#!/usr/bin/env node
/**
 * Seeder script to create test users in the database
 * Usage: npm run seed
 * Or: node scripts/seed-users.js
 */

const path = require('path');
require('dotenv').config();

const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'school_erp',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Define models inline
const School = sequelize.define('School', {
  id: {
    type: Sequelize.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  schoolCode: {
    type: Sequelize.STRING(50),
    unique: true,
    allowNull: false,
    field: 'school_code'
  },
  schoolName: {
    type: Sequelize.STRING(255),
    allowNull: false,
    field: 'school_name'
  },
  address: {
    type: Sequelize.TEXT
  },
  city: {
    type: Sequelize.STRING(100)
  },
  state: {
    type: Sequelize.STRING(100)
  },
  pincode: {
    type: Sequelize.STRING(10)
  },
  country: {
    type: Sequelize.STRING(100),
    defaultValue: 'India'
  },
  phone: {
    type: Sequelize.STRING(20)
  },
  email: {
    type: Sequelize.STRING(255)
  },
  website: {
    type: Sequelize.STRING(255)
  }
}, {
  tableName: 'schools',
  timestamps: true,
  underscored: true
});

const User = sequelize.define('User', {
  id: {
    type: Sequelize.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  schoolId: {
    type: Sequelize.BIGINT.UNSIGNED,
    allowNull: false,
    field: 'school_id'
  },
  userType: {
    type: Sequelize.ENUM('student', 'teacher', 'parent', 'admin', 'super_admin', 'head_of_school', 'department_head'),
    allowNull: false,
    field: 'user_type'
  },
  email: {
    type: Sequelize.STRING(255),
    unique: true,
    allowNull: false
  },
  password: {
    type: Sequelize.STRING(255),
    allowNull: false
  },
  mobile: {
    type: Sequelize.STRING(20)
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  },
  emailVerifiedAt: {
    type: Sequelize.DATE,
    field: 'email_verified_at'
  }
}, {
  tableName: 'users',
  timestamps: true,
  underscored: true
});

// Define Student model
const Student = sequelize.define('Student', {
  id: {
    type: Sequelize.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: Sequelize.BIGINT.UNSIGNED,
    allowNull: false,
    field: 'user_id'
  },
  studentId: {
    type: Sequelize.STRING(50),
    unique: true,
    field: 'student_id'
  },
  firstName: {
    type: Sequelize.STRING(100),
    allowNull: false,
    field: 'first_name'
  },
  lastName: {
    type: Sequelize.STRING(100),
    allowNull: false,
    field: 'last_name'
  }
}, {
  tableName: 'students',
  timestamps: true,
  underscored: true
});

// Define Teacher model
const Teacher = sequelize.define('Teacher', {
  id: {
    type: Sequelize.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: Sequelize.BIGINT.UNSIGNED,
    allowNull: false,
    field: 'user_id'
  },
  employeeId: {
    type: Sequelize.STRING(50),
    unique: true,
    field: 'employee_id'
  },
  firstName: {
    type: Sequelize.STRING(100),
    allowNull: false,
    field: 'first_name'
  },
  lastName: {
    type: Sequelize.STRING(100),
    allowNull: false,
    field: 'last_name'
  }
}, {
  tableName: 'teachers',
  timestamps: true,
  underscored: true
});

// Define Parent model
const Parent = sequelize.define('Parent', {
  id: {
    type: Sequelize.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: Sequelize.BIGINT.UNSIGNED,
    allowNull: false,
    field: 'user_id'
  },
  firstName: {
    type: Sequelize.STRING(100),
    allowNull: false,
    field: 'first_name'
  },
  lastName: {
    type: Sequelize.STRING(100),
    allowNull: false,
    field: 'last_name'
  }
}, {
  tableName: 'parents',
  timestamps: true,
  underscored: true
});

// Test users data
const testUsers = [
  {
    userType: 'super_admin',
    email: 'superadmin@school.com',
    password: 'password',
    mobile: '+1234567890'
  },
  {
    userType: 'admin',
    email: 'admin@school.com',
    password: 'password',
    mobile: '+1234567891'
  },
  {
    userType: 'head_of_school',
    email: 'principal@school.com',
    password: 'password',
    mobile: '+1234567892'
  },
  {
    userType: 'department_head',
    email: 'depthead@school.com',
    password: 'password',
    mobile: '+1234567893'
  },
  {
    userType: 'teacher',
    email: 'teacher@school.com',
    password: 'password',
    mobile: '+1234567894'
  },
  {
    userType: 'student',
    email: 'student@school.com',
    password: 'password',
    mobile: '+1234567895'
  },
  {
    userType: 'parent',
    email: 'parent@school.com',
    password: 'password',
    mobile: '+1234567896'
  }
];

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

const seed = async () => {
  try {
    console.log('\n🔌 Connecting to database...');
    await sequelize.authenticate();
    console.log('✓ Database connected');

    // Create or find school
    console.log('\n🏫 Setting up school...');
    let school = await School.findOne({ where: { schoolCode: 'DEMO001' } });
    
    if (!school) {
      school = await School.create({
        schoolCode: 'DEMO001',
        schoolName: 'Demo School ERP System',
        address: '123 Education Street',
        city: 'Demo City',
        state: 'Demo State',
        pincode: '000000',
        country: 'India',
        phone: '+91-1234567890',
        email: 'info@demoschool.com',
        website: 'https://demoschool.com'
      });
      console.log('✓ Created school: DEMO001');
    } else {
      console.log('✓ School already exists: DEMO001');
    }

    // Create users and their profiles
    console.log('\n👥 Creating test users...\n');
    let created = 0;
    let skipped = 0;

    for (const userData of testUsers) {
      const existingUser = await User.findOne({ where: { email: userData.email } });
      
      if (existingUser) {
        console.log(`  ⊘ ${userData.email} (already exists)`);
        skipped++;
        continue;
      }

      const hashedPassword = await hashPassword(userData.password);
      const user = await User.create({
        ...userData,
        schoolId: school.id,
        password: hashedPassword,
        emailVerifiedAt: new Date()
      });

      // Create profile based on user type
      if (user.userType === 'student') {
        await Student.create({
          userId: user.id,
          studentId: `STU${user.id.toString().padStart(4, '0')}`,
          firstName: 'Student',
          lastName: 'User'
        });
      } else if (user.userType === 'teacher') {
        await Teacher.create({
          userId: user.id,
          employeeId: `TCH${user.id.toString().padStart(4, '0')}`,
          firstName: 'Teacher',
          lastName: 'User'
        });
      } else if (user.userType === 'parent') {
        await Parent.create({
          userId: user.id,
          firstName: 'Parent',
          lastName: 'User'
        });
      }

      console.log(`  ✓ ${userData.userType.padEnd(15)} - ${userData.email}`);
      created++;
    }

    console.log(`\n✅ Seeding complete! Created: ${created}, Skipped: ${skipped}`);
    console.log('\n📋 Test Credentials:');
    console.log('═'.repeat(55));
    console.log('User Type          | Email                    | Password');
    console.log('─'.repeat(55));
    testUsers.forEach(user => {
      console.log(`${user.userType.padEnd(18)} | ${user.email.padEnd(24)} | password`);
    });
    console.log('═'.repeat(55) + '\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
};

seed();
