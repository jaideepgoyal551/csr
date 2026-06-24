const bcrypt = require('bcryptjs');
const db = require('./db');

async function seed() {
  try {
    console.log('Starting database seed...');

    // Clear existing data
    await db.query('DELETE FROM sdg_mapping');
    await db.query('DELETE FROM impact_scores');
    await db.query('DELETE FROM documents');
    await db.query('DELETE FROM project_updates');
    await db.query('DELETE FROM projects');
    await db.query('DELETE FROM ngos');
    await db.query('DELETE FROM companies');
    await db.query('DELETE FROM users');

    // Reset auto-increment
    await db.query('ALTER TABLE users AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE companies AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE ngos AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE projects AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE project_updates AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE impact_scores AUTO_INCREMENT = 1');
    await db.query('ALTER TABLE sdg_mapping AUTO_INCREMENT = 1');

    const hash = await bcrypt.hash('password123', 10);

    // Admin user
    const admin = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Admin User', 'admin@csr.com', hash, 'admin']
    );

    // Companies
    const company1 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Rahul Sharma', 'rahul@tata.com', hash, 'company']
    );
    const comp1 = await db.query(
      'INSERT INTO companies (user_id, company_name, industry, description) VALUES (?, ?, ?, ?)',
      [company1.insertId, 'Tata Group', 'Conglomerate', 'Leading Indian multinational conglomerate']
    );

    const company2 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Priya Patel', 'priya@reliance.com', hash, 'company']
    );
    const comp2 = await db.query(
      'INSERT INTO companies (user_id, company_name, industry, description) VALUES (?, ?, ?, ?)',
      [company2.insertId, 'Reliance Industries', 'Energy & Telecom', 'Indian multinational conglomerate']
    );

    const company3 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Amit Verma', 'amit@infosys.com', hash, 'company']
    );
    const comp3 = await db.query(
      'INSERT INTO companies (user_id, company_name, industry, description) VALUES (?, ?, ?, ?)',
      [company3.insertId, 'Infosys', 'IT Services', 'Global leader in digital services']
    );

    // NGOs
    const ngo1 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Meena Devi', 'meena@pratham.org', hash, 'ngo']
    );
    const ng1 = await db.query(
      'INSERT INTO ngos (user_id, ngo_name, registration_number, email, phone, address, verified, trust_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [ngo1.insertId, 'Pratham Education Foundation', 'NGO-2018-0421', 'info@pratham.org', '+91-11-4222-5000', 'New Delhi, India', 1, 85.50]
    );

    const ngo2 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Dr. Vikram Joshi', 'vikram@sewa.org', hash, 'ngo']
    );
    const ng2 = await db.query(
      'INSERT INTO ngos (user_id, ngo_name, registration_number, email, phone, address, verified, trust_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [ngo2.insertId, 'SEWA Rural Health', 'NGO-2019-0788', 'contact@sewa.org', '+91-79-2658-4000', 'Ahmedabad, Gujarat', 1, 78.30]
    );

    const ngo3 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Sunita Reddy', 'sunita@vanrai.org', hash, 'ngo']
    );
    const ng3 = await db.query(
      'INSERT INTO ngos (user_id, ngo_name, registration_number, email, phone, address, verified, trust_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [ngo3.insertId, 'Vanrai Foundation', 'NGO-2020-0123', 'hello@vanrai.org', '+91-20-2645-3000', 'Pune, Maharashtra', 1, 72.00]
    );

    const ngo4 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Arun Kumar', 'arun@nari.org', hash, 'ngo']
    );
    const ng4 = await db.query(
      'INSERT INTO ngos (user_id, ngo_name, registration_number, email, phone, address, verified, trust_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [ngo4.insertId, 'Nari Shakti Sangathan', 'NGO-2021-0567', 'connect@nari.org', '+91-22-2202-1000', 'Mumbai, Maharashtra', 0, 45.00]
    );

    const ngo5 = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Kavita Singh', 'kavita@skill.org', hash, 'ngo']
    );
    const ng5 = await db.query(
      'INSERT INTO ngos (user_id, ngo_name, registration_number, email, phone, address, verified, trust_score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [ngo5.insertId, 'Skill India Foundation', 'NGO-2022-0890', 'info@skillfoundation.org', '+91-44-2855-2000', 'Chennai, Tamil Nadu', 1, 91.20]
    );

    // Projects
    const p1 = await db.query(
      'INSERT INTO projects (company_id, ngo_id, title, description, category, budget, location, latitude, longitude, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [comp1.insertId, ng1.insertId, 'Digital Literacy in Rural Schools', 'Providing digital education tools and training to 50 rural schools in Uttar Pradesh', 'Education', 2500000, 'Lucknow, UP', 26.8467, 80.9462, '2024-01-15', '2024-12-15', 'in_progress']
    );

    const p2 = await db.query(
      'INSERT INTO projects (company_id, ngo_id, title, description, category, budget, location, latitude, longitude, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [comp1.insertId, ng2.insertId, 'Clean Water Initiative', 'Installing water purification systems in 100 villages of Rajasthan', 'Healthcare', 5000000, 'Jaipur, RJ', 26.9124, 75.7873, '2024-02-01', '2024-11-30', 'in_progress']
    );

    const p3 = await db.query(
      'INSERT INTO projects (company_id, ngo_id, title, description, category, budget, location, latitude, longitude, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [comp2.insertId, ng4.insertId, 'Women Entrepreneurship Program', 'Training 5000 women in small business management and micro-enterprise development', 'Women Empowerment', 3500000, 'Mumbai, MH', 19.0760, 72.8777, '2024-03-01', '2025-02-28', 'active']
    );

    const p4 = await db.query(
      'INSERT INTO projects (company_id, ngo_id, title, description, category, budget, location, latitude, longitude, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [comp2.insertId, ng3.insertId, 'Green Tomorrow: Massive Plantation Drive', 'Planting 1 million trees across degraded forest land in Madhya Pradesh', 'Plantation', 8000000, 'Bhopal, MP', 23.2599, 77.4126, '2024-04-01', '2025-03-31', 'active']
    );

    const p5 = await db.query(
      'INSERT INTO projects (company_id, ngo_id, title, description, category, budget, location, latitude, longitude, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [comp3.insertId, ng5.insertId, 'Tech Skills for Youth', 'Providing coding and digital skills training to 10000 underprivileged youth', 'Skill Development', 6000000, 'Bangalore, KA', 12.9716, 77.5946, '2024-01-10', '2024-10-15', 'completed']
    );

    const p6 = await db.query(
      'INSERT INTO projects (company_id, ngo_id, title, description, category, budget, location, latitude, longitude, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [comp3.insertId, ng1.insertId, 'School Infrastructure Development', 'Building and renovating classrooms in 30 government schools in Bihar', 'Education', 4000000, 'Patna, BR', 25.5941, 85.1376, '2024-05-01', '2025-04-30', 'pending']
    );

    const p7 = await db.query(
      'INSERT INTO projects (company_id, ngo_id, title, description, category, budget, location, latitude, longitude, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [comp1.insertId, ng5.insertId, 'Sustainable Agriculture Training', 'Training farmers in sustainable agricultural practices across Punjab', 'Skill Development', 3000000, 'Ludhiana, PB', 30.9010, 75.8573, '2024-06-01', '2025-01-31', 'active']
    );

    // Project updates
    await db.query(
      'INSERT INTO project_updates (project_id, beneficiaries_reached, budget_utilized, progress_percentage, remarks) VALUES (?, ?, ?, ?, ?)',
      [p1.insertId, 2500, 1200000, 45, 'Completed digital infrastructure setup in 25 schools. Teacher training in progress.']
    );
    await db.query(
      'INSERT INTO project_updates (project_id, beneficiaries_reached, budget_utilized, progress_percentage, remarks) VALUES (?, ?, ?, ?, ?)',
      [p1.insertId, 3800, 1800000, 60, 'Expanded to 35 schools. Students showing significant improvement in digital skills.']
    );
    await db.query(
      'INSERT INTO project_updates (project_id, beneficiaries_reached, budget_utilized, progress_percentage, remarks) VALUES (?, ?, ?, ?, ?)',
      [p2.insertId, 15000, 2500000, 40, 'Installed purification systems in 45 villages.']
    );
    await db.query(
      'INSERT INTO project_updates (project_id, beneficiaries_reached, budget_utilized, progress_percentage, remarks) VALUES (?, ?, ?, ?, ?)',
      [p5.insertId, 8500, 5500000, 90, 'Training completed for 8500 youth. Placement drive initiated.']
    );
    await db.query(
      'INSERT INTO project_updates (project_id, beneficiaries_reached, budget_utilized, progress_percentage, remarks) VALUES (?, ?, ?, ?, ?)',
      [p5.insertId, 10000, 5800000, 100, 'All 10000 youth trained. 7500 placed in jobs or higher education. Project completed successfully.']
    );

    // Impact scores
    const scores = [
      { pid: p1.insertId, sc: 72.5 },
      { pid: p2.insertId, sc: 65.0 },
      { pid: p5.insertId, sc: 88.3 },
      { pid: p7.insertId, sc: 45.0 },
    ];
    for (const s of scores) {
      await db.query('INSERT INTO impact_scores (project_id, score) VALUES (?, ?)', [s.pid, s.sc]);
    }

    // SDG mapping
    const sdgs = [
      { pid: p1.insertId, code: 'SDG 4' },
      { pid: p2.insertId, code: 'SDG 3' },
      { pid: p3.insertId, code: 'SDG 5' },
      { pid: p4.insertId, code: 'SDG 13' },
      { pid: p4.insertId, code: 'SDG 15' },
      { pid: p5.insertId, code: 'SDG 8' },
      { pid: p6.insertId, code: 'SDG 4' },
      { pid: p7.insertId, code: 'SDG 8' },
    ];
    for (const s of sdgs) {
      await db.query('INSERT INTO sdg_mapping (project_id, sdg_code) VALUES (?, ?)', [s.pid, s.code]);
    }

    console.log('Seed completed successfully!');
    console.log('');
    console.log('Login Credentials:');
    console.log('─────────────────');
    console.log('Admin:   admin@csr.com / password123');
    console.log('Company: rahul@tata.com / password123');
    console.log('Company: priya@reliance.com / password123');
    console.log('Company: amit@infosys.com / password123');
    console.log('NGO:     meena@pratham.org / password123');
    console.log('NGO:     vikram@sewa.org / password123');
    console.log('NGO:     sunita@vanrai.org / password123');
    console.log('NGO:     arun@nari.org / password123');
    console.log('NGO:     kavita@skill.org / password123');
    console.log('');
    console.log('All passwords: password123');

    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
