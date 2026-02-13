/**
 * MySQL Database Management Script
 * 
 * Unified script for database setup, testing, and reset operations.
 * 
 * Usage:
 *   npm run db:setup   - Initialize database (first time setup)
 *   npm run db:test    - Test connection and verify setup
 *   npm run db:reset   - Reset database (deletes all data!)
 */

const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const readline = require('readline');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

// MySQL connection configuration
const config = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'jamila_security_app',
  multipleStatements: true
};

// Expected database structure
const EXPECTED_TABLES = [
  'users', 'applications', 'personal_background', 'educational_background',
  'employment_background', 'trainings', 'job_references', 'certifications',
  'interview_schedule', 'exam_schedule', 'activity_logs', 'application_status_history'
];

const EXPECTED_VIEWS = [
  'vw_application_details', 'vw_upcoming_interviews',
  'vw_upcoming_exams', 'vw_application_statistics'
];

// Prompt for confirmation
function askConfirmation(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(question, answer => {
      rl.close();
      resolve(answer.toLowerCase() === 'yes');
    });
  });
}

// Execute schema file
async function executeSchema(connection, isUpdate = false) {
  const schemaPath = path.join(__dirname, 'schema-mysql.sql');
  let schema = await fs.readFile(schemaPath, 'utf8');
  
  // Hash passwords for default users
  const adminPassword = await bcrypt.hash('admin123', 10);
  const hrPassword = await bcrypt.hash('hr123', 10);
  
  // Replace placeholder passwords
  schema = schema.replace(/\$2b\$10\$YourHashedPasswordHere/g, (match, offset, string) => {
    const beforeMatch = string.substring(0, offset);
    const adminCount = (beforeMatch.match(/'admin'/g) || []).length;
    return adminCount > 0 && string.substring(offset - 100, offset).includes("'admin'") 
      ? adminPassword 
      : hrPassword;
  });

  // Parse schema into individual statements
  const statements = [];
  let currentStatement = '';
  let customDelimiter = ';';

  const lines = schema.split('\n');
  for (let line of lines) {
    if (line.trim().startsWith('DELIMITER')) {
      const parts = line.trim().split(/\s+/);
      customDelimiter = parts[1] === '$$' ? '$$' : ';';
      continue;
    }

    if (line.trim().startsWith('--') || line.trim() === '') {
      continue;
    }

    currentStatement += line + '\n';

    if (customDelimiter === '$$') {
      if (line.trim().endsWith('$$')) {
        statements.push(currentStatement.replace(/\$\$/g, '').trim());
        currentStatement = '';
      }
    } else {
      if (line.trim().endsWith(';')) {
        statements.push(currentStatement.trim());
        currentStatement = '';
      }
    }
  }

  // Execute statements
  console.log('📋 Executing schema statements...');
  let executedCount = 0;
  
  for (const statement of statements) {
    if (statement.trim()) {
      try {
        await connection.query(statement);
        executedCount++;
      } catch (error) {
        if (!error.message.includes('already exists') && 
            !error.message.includes('Duplicate key')) {
          console.error(`❌ Error: ${error.message}`);
        }
      }
    }
  }

  console.log(`✅ Executed ${executedCount} schema statements`);
  return executedCount;
}

// Setup database (first time initialization)
async function setupDatabase() {
  let connection;
  
  try {
    console.log('🚀 Starting MySQL database setup...\n');

    // Connect without database selection
    connection = await mysql.createConnection({
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
      multipleStatements: true
    });

    console.log('✅ Connected to MySQL server');

    // Create database
    const dbName = config.database;
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ Database '${dbName}' created/verified`);

    // Switch to database
    await connection.query(`USE ${dbName}`);
    console.log(`✅ Switched to database '${dbName}'\n`);

    // Execute schema
    await executeSchema(connection);

    // Verify setup
    const [tables] = await connection.query('SHOW TABLES');
    console.log(`\n✅ Created ${tables.length} tables:`);
    tables.forEach(t => console.log(`   • ${Object.values(t)[0]}`));

    const [views] = await connection.query("SHOW FULL TABLES WHERE Table_type = 'VIEW'");
    console.log(`\n✅ Created ${views.length} views:`);
    views.forEach(v => console.log(`   • ${Object.values(v)[0]}`));

    const [users] = await connection.query('SELECT username, email, role FROM users');
    console.log(`\n✅ Default users (${users.length}):`);
    users.forEach(u => console.log(`   • ${u.username} (${u.email}) - ${u.role}`));

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎉 Database setup completed successfully!\n');
    console.log('📝 Default credentials:');
    console.log('   Admin: username=admin, password=admin123');
    console.log('   HR: username=hr_user, password=hr123\n');
    console.log('⚠️  Change these passwords in production!\n');

  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('✅ Connection closed\n');
    }
  }
}

// Test database connection and verify setup
async function testDatabase() {
  let connection;
  
  try {
    console.log('\n🔍 Testing MySQL Database Connection...\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Connect
    connection = await mysql.createConnection(config);
    console.log('✅ Connection successful\n');

    // Check version
    const [versionResult] = await connection.query('SELECT VERSION() as version');
    console.log(`✅ MySQL Version: ${versionResult[0].version}\n`);

    // Check tables
    const [tables] = await connection.query('SHOW TABLES');
    const existingTables = tables.map(t => Object.values(t)[0]);
    const missingTables = EXPECTED_TABLES.filter(t => !existingTables.includes(t));

    console.log('📊 Tables Verification:');
    if (missingTables.length === 0) {
      console.log(`   ✅ All ${EXPECTED_TABLES.length} tables exist`);
    } else {
      console.log(`   ⚠️  Missing ${missingTables.length} tables:`, missingTables.join(', '));
    }

    // Check views
    const [views] = await connection.query("SHOW FULL TABLES WHERE Table_type = 'VIEW'");
    const existingViews = views.map(v => Object.values(v)[0]);
    const missingViews = EXPECTED_VIEWS.filter(v => !existingViews.includes(v));

    console.log('👁️  Views Verification:');
    if (missingViews.length === 0) {
      console.log(`   ✅ All ${EXPECTED_VIEWS.length} views exist`);
    } else {
      console.log(`   ⚠️  Missing ${missingViews.length} views:`, missingViews.join(', '));
    }

    // Check users
    const [users] = await connection.query('SELECT username, email, role FROM users');
    console.log(`\n👤 Default Users (${users.length}):`);
    users.forEach(u => console.log(`   • ${u.username} (${u.email}) - ${u.role}`));

    // Check indexes
    const [indexes] = await connection.query(`
      SELECT COUNT(DISTINCT INDEX_NAME) as count
      FROM information_schema.STATISTICS
      WHERE TABLE_SCHEMA = ? AND INDEX_NAME != 'PRIMARY'
    `, [config.database]);
    console.log(`\n🔍 Indexes: ${indexes[0].count} custom indexes`);

    // Data statistics
    const [appCount] = await connection.query('SELECT COUNT(*) as count FROM applications');
    const [personalCount] = await connection.query('SELECT COUNT(*) as count FROM personal_background');
    console.log(`\n📋 Data Statistics:`);
    console.log(`   Applications: ${appCount[0].count}`);
    console.log(`   Personal Records: ${personalCount[0].count}`);

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    if (missingTables.length === 0 && missingViews.length === 0 && users.length > 0) {
      console.log('✅ DATABASE TEST PASSED\n');
      console.log('🎉 Your database is properly configured!');
      console.log('🚀 Start the server with: npm start\n');
      return true;
    } else {
      console.log('⚠️  DATABASE TEST INCOMPLETE\n');
      console.log('Run: npm run db:setup\n');
      return false;
    }

  } catch (error) {
    console.log('❌ DATABASE TEST FAILED\n');
    console.error('Error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 MySQL is not running or port is incorrect');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 Check username/password in .env file');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.error('\n💡 Database does not exist. Run: npm run db:setup');
    }
    
    return false;
  } finally {
    if (connection) {
      await connection.end();
      console.log('✅ Connection closed\n');
    }
  }
}

// Reset database (delete all data and recreate)
async function resetDatabase() {
  let connection;
  
  try {
    console.log('\n⚠️  DATABASE RESET WARNING\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log('This will DELETE ALL DATA from your database!');
    console.log('This action CANNOT be undone.\n');
    console.log(`Database: ${config.database}`);
    console.log(`Host: ${config.host}\n`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Ask for confirmation
    const confirmed = await askConfirmation('Type "yes" to proceed with reset: ');
    
    if (!confirmed) {
      console.log('\n✅ Reset cancelled. Your data is safe.\n');
      return;
    }

    console.log('\n🚀 Starting database reset...\n');

    // Connect
    connection = await mysql.createConnection(config);
    console.log('✅ Connected to MySQL');

    // Disable foreign key checks
    await connection.query('SET FOREIGN_KEY_CHECKS = 0');

    // Drop all tables
    const [tables] = await connection.query('SHOW TABLES');
    const tableNames = tables.map(t => Object.values(t)[0]);

    if (tableNames.length > 0) {
      console.log(`\n🗑️  Dropping ${tableNames.length} tables...`);
      for (const tableName of tableNames) {
        await connection.query(`DROP TABLE IF EXISTS ${tableName}`);
        console.log(`   ✅ Dropped: ${tableName}`);
      }
    }

    // Drop all views
    const [views] = await connection.query("SHOW FULL TABLES WHERE Table_type = 'VIEW'");
    const viewNames = views.map(v => Object.values(v)[0]);

    if (viewNames.length > 0) {
      console.log(`\n🗑️  Dropping ${viewNames.length} views...`);
      for (const viewName of viewNames) {
        await connection.query(`DROP VIEW IF EXISTS ${viewName}`);
        console.log(`   ✅ Dropped: ${viewName}`);
      }
    }

    // Re-enable foreign key checks
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');

    // Recreate schema
    console.log('\n📄 Recreating schema...');
    await executeSchema(connection);

    // Verify
    const [newTables] = await connection.query('SHOW TABLES');
    console.log(`\n✅ Created ${newTables.length} tables`);

    const [users] = await connection.query('SELECT username, email, role FROM users');
    console.log(`✅ Default users: ${users.length}\n`);

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎉 Database reset completed successfully!\n');
    console.log('📝 Default credentials:');
    console.log('   Admin: username=admin, password=admin123');
    console.log('   HR: username=hr_user, password=hr123\n');

  } catch (error) {
    console.error('\n❌ Reset failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('✅ Connection closed\n');
    }
  }
}

// Main execution
const command = process.argv[2];

switch (command) {
  case 'setup':
    setupDatabase();
    break;
  case 'test':
    testDatabase().then(success => process.exit(success ? 0 : 1));
    break;
  case 'reset':
    resetDatabase();
    break;
  default:
    console.log('\n📘 MySQL Database Management\n');
    console.log('Usage:');
    console.log('  node setup.js setup  - Initialize database');
    console.log('  node setup.js test   - Test connection');
    console.log('  node setup.js reset  - Reset database (deletes all data!)\n');
    console.log('Or use npm scripts:');
    console.log('  npm run db:setup');
    console.log('  npm run db:test');
    console.log('  npm run db:reset\n');
    process.exit(1);
}
