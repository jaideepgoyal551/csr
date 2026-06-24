const db = require('../config/db');
const { calculateImpactScore, calculateNgoTrustScore } = require('../services/impactService');

exports.addUpdate = async (req, res, next) => {
  try {
    const { project_id, beneficiaries_reached, budget_utilized, progress_percentage, remarks } = req.body;

    if (!project_id) {
      return res.status(400).json({ error: 'Project ID is required' });
    }

    const result = await db.query(
      'INSERT INTO project_updates (project_id, beneficiaries_reached, budget_utilized, progress_percentage, remarks) VALUES (?, ?, ?, ?, ?) RETURNING *',
      [project_id, beneficiaries_reached || 0, budget_utilized || 0, progress_percentage || 0, remarks]
    );

    // Update project status if progress is 100%
    if (parseFloat(progress_percentage) >= 100) {
      await db.query("UPDATE projects SET status = 'completed' WHERE id = ?", [project_id]);
    } else if (parseFloat(progress_percentage) > 0) {
      await db.query("UPDATE projects SET status = 'in_progress' WHERE id = ?", [project_id]);
    }

    // Recalculate impact score
    try {
      await calculateImpactScore(project_id);
    } catch (e) {
      console.error('Impact score calculation error:', e.message);
    }

    // Recalculate NGO trust score
    try {
      const project = await db.query('SELECT ngo_id FROM projects WHERE id = ?', [project_id]);
      if (project.rows.length > 0 && project.rows[0].ngo_id) {
        await calculateNgoTrustScore(project.rows[0].ngo_id);
      }
    } catch (e) {
      console.error('Trust score calculation error:', e.message);
    }

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

exports.getUpdates = async (req, res, next) => {
  try {
    const result = await db.query(
      'SELECT * FROM project_updates WHERE project_id = ? ORDER BY created_at DESC',
      [req.params.projectId]
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

exports.updateUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { beneficiaries_reached, budget_utilized, progress_percentage, remarks } = req.body;

    const result = await db.query(
      'UPDATE project_updates SET beneficiaries_reached = COALESCE(?, beneficiaries_reached), budget_utilized = COALESCE(?, budget_utilized), progress_percentage = COALESCE(?, progress_percentage), remarks = COALESCE(?, remarks) WHERE id = ? RETURNING *',
      [beneficiaries_reached, budget_utilized, progress_percentage, remarks, id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: 'Update not found' });
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};
