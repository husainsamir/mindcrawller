// backend/db/dbSetup.js
const mysql = require('mysql2/promise');

async function createTables() {
  try {
    const conn = await mysql.createConnection({
      host: 'localhost',          
      user: 'root',            
      password: '', 
      database: 'mindcraw_apptest', 
      port: 3306
    });
      conn.connect(()=>{
          console.log("✅ Connected to MySQL successfully!");
      })
   

    // Create Doctor table
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS Doctor (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100),
        specialization VARCHAR(100),
        phone VARCHAR(15),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create Patient table
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS Patient (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100),
        phone VARCHAR(15),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Patient and Doctor tables created successfully!");
    await conn.end();

  } catch (error) {
    console.error("❌ MySQL connection or table creation failed:", error);
  }
}

// Export function
module.exports = createTables;
