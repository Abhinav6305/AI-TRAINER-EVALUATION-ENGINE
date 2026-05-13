import { db } from './src/services/database.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function setupDatabase() {
  try {
    console.log('Setting up AURA database...')

    // Read schema file
    const schemaPath = path.join(__dirname, 'db', 'schema.sql')
    const schemaSQL = fs.readFileSync(schemaPath, 'utf8')

    // Split SQL commands and execute them
    const commands = schemaSQL
      .split(';')
      .map(cmd => cmd.trim())
      .filter(cmd => cmd.length > 0 && !cmd.startsWith('--'))

    for (const command of commands) {
      if (command.trim()) {
        await db.query(command)
      }
    }

    console.log('✅ Database schema created successfully!')

    // Create default admin user
    const bcrypt = await import('bcryptjs')
    const hashedPassword = await bcrypt.default.hash('admin123', 12)

    try {
      await db.query(`
        INSERT INTO users (id, email, password_hash, full_name, role, organization)
        VALUES ('admin-user-id', 'admin@aura.ai', $1, 'AURA Administrator', 'admin', 'AURA AI')
      `, [hashedPassword])
      console.log('✅ Default admin user created: admin@aura.ai / admin123')
    } catch (error) {
      console.log('ℹ️  Admin user may already exist, skipping...')
    }

    console.log('🎉 AURA database setup complete!')
    console.log('🚀 You can now start the backend server with: npm run dev')

  } catch (error) {
    console.error('❌ Database setup failed:', error)
    process.exit(1)
  } finally {
    await db.close()
  }
}

setupDatabase()