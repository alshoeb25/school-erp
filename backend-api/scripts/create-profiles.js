#!/usr/bin/env node
/**
 * Create profile records for existing users
 */

const path = require('path');
require('dotenv').config();

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'school_erp',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false
  }
);

const User = sequelize.define('User', {
  id: { type: Sequelize.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  schoolId: { type: Sequelize.BIGINT.UNSIGNED, field: 'school_id' },
  userType: { type: Sequelize.ENUM('student', 'teacher', 'parent', 'admin', 'super_admin', 'head_of_school', 'department_head'), field: 'user_type' },
  email: { type: Sequelize.STRING(255) }
}, { tableName: 'users', timestamps: true, underscored: true });

const Student = sequelize.define('Student', {
  id: { type: Sequelize.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  userId: { type: Sequelize.BIGINT.UNSIGNED, field: 'user_id' },
  schoolId: { type: Sequelize.BIGINT.UNSIGNED, field: 'school_id' },
  studentId: { type: Sequelize.STRING(50), field: 'student_id' },
  firstName: { type: Sequelize.STRING(100), field: 'first_name' },
  lastName: { type: Sequelize.STRING(100), field: 'last_name' }
}, { tableName: 'students', timestamps: true, underscored: true });

const Teacher = sequelize.define('Teacher', {
  id: { type: Sequelize.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  userId: { type: Sequelize.BIGINT.UNSIGNED, field: 'user_id' },
  schoolId: { type: Sequelize.BIGINT.UNSIGNED, field: 'school_id' },
  employeeId: { type: Sequelize.STRING(50), field: 'employee_id' },
  firstName: { type: Sequelize.STRING(100), field: 'first_name' },
  lastName: { type: Sequelize.STRING(100), field: 'last_name' }
}, { tableName: 'teachers', timestamps: true, underscored: true });

const Parent = sequelize.define('Parent', {
  id: { type: Sequelize.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
  userId: { type: Sequelize.BIGINT.UNSIGNED, field: 'user_id' },
  schoolId: { type: Sequelize.BIGINT.UNSIGNED, field: 'school_id' },
  firstName: { type: Sequelize.STRING(100), field: 'first_name' },
  lastName: { type: Sequelize.STRING(100), field: 'last_name' }
}, { tableName: 'parents', timestamps: true, underscored: true });

const createProfiles = async () => {
  try {
    console.log('\n🔌 Connecting to database...');
    await sequelize.authenticate();
    console.log('✓ Connected\n');

    // Get all users
    const users = await User.findAll();
    console.log(`Found ${users.length} users\n`);

    let created = 0;
    let skipped = 0;

    for (const user of users) {
      if (user.userType === 'student') {
        const existing = await Student.findOne({ where: { userId: user.id } });
        if (!existing) {
          await Student.create({
            userId: user.id,
            schoolId: user.schoolId,
            studentId: `STU${user.id.toString().padStart(4, '0')}`,
            firstName: 'Student',
            lastName: 'User'
          });
          console.log(`✓ Created student profile for ${user.email}`);
          created++;
        } else {
          skipped++;
        }
      } else if (user.userType === 'teacher') {
        const existing = await Teacher.findOne({ where: { userId: user.id } });
        if (!existing) {
          await Teacher.create({
            userId: user.id,
            schoolId: user.schoolId,
            employeeId: `TCH${user.id.toString().padStart(4, '0')}`,
            firstName: 'Teacher',
            lastName: 'User'
          });
          console.log(`✓ Created teacher profile for ${user.email}`);
          created++;
        } else {
          skipped++;
        }
      } else if (user.userType === 'parent') {
        const existing = await Parent.findOne({ where: { userId: user.id } });
        if (!existing) {
          await Parent.create({
            userId: user.id,
            schoolId: user.schoolId,
            firstName: 'Parent',
            lastName: 'User'
          });
          console.log(`✓ Created parent profile for ${user.email}`);
          created++;
        } else {
          skipped++;
        }
      }
    }

    console.log(`\n✅ Done! Created: ${created}, Skipped: ${skipped}\n`);
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
};

createProfiles();
