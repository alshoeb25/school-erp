/**
 * Seeder script to create test users in the database
 * Run from backend-api: node ../database/seeds/create-test-users.js
 */

const path = require('path');

// Load environment variables
if (require.main === module) {
  try {
    require('dotenv').config({ path: path.join(__dirname, '../../backend-api/.env') });
  } catch (e) {
    // dotenv not found, continue with defaults
  }
}

const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');

// Initialize Sequelize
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

// Define School model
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
  },
  logoUrl: {
    type: Sequelize.TEXT,
    field: 'logo_url'
  }
}, {
  tableName: 'schools',
  timestamps: true,
  underscored: true
});

// Define User model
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
    allowNull: false,
    validate: {
      isEmail: true
    }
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
  },
  twoFactorEnabled: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
    field: 'two_factor_enabled'
  },
  lastLoginAt: {
    type: Sequelize.DATE,
    field: 'last_login_at'
  },
  lastLoginIp: {
    type: Sequelize.STRING(45),
    field: 'last_login_ip'
  }
}, {
  tableName: 'users',
  timestamps: true,
  underscored: true
});

// Hash password helper
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

// Test users
const testUsers = [
  {
    userType: 'super_admin',
    email: 'superadmin@school.com',
    password: 'password',
    mobile: '+1234567890',
    emailVerifiedAt: new Date()
  },
  {
    userType: 'admin',
    email: 'admin@school.com',
    password: 'password',
    mobile: '+1234567891',
    emailVerifiedAt: new Date()
  },
  {
    userType: 'head_of_school',
    email: 'principal@school.com',
    password: 'password',
    mobile: '+1234567892',
    emailVerifiedAt: new Date()
  },
  {
    userType: 'department_head',
    email: 'depthead@school.com',
    password: 'password',
    mobile: '+1234567893',
    emailVerifiedAt: new Date()
  },
  {
    userType: 'teacher',
    email: 'teacher@school.com',
    password: 'password',
    mobile: '+1234567894',
    emailVerifiedAt: new Date()
  },
  {
    userType: 'student',
    email: 'student@school.com',
    password: 'password',
    mobile: '+1234567895',
    emailVerifiedAt: new Date()
  },
  {
    userType: 'parent',
    email: 'parent@school.com',
    password: 'password',
    mobile: '+1234567896',
    emailVerifiedAt: new Date()
  }
];

const seedDatabase = async () => {
  try {
    // Test connection
    await sequelize.authenticate();
    console.log('✓ Database connected successfully');

    // Create or get default school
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
      console.log('✓ Created default school');
    } else {
      console.log('✓ Using existing school');
    }

    // Hash passwords and create users
    console.log('\n📝 Creating test users...\n');
    
    for (const userData of testUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ where: { email: userData.email } });
      
      if (existingUser) {
        console.log(`⊘ User ${userData.email} already exists. Skipping...`);
        continue;
      }

      // Hash password
      const hashedPassword = await hashPassword(userData.password);

      // Create user with school ID
      const user = await User.create({
        ...userData,
        schoolId: school.id,
        password: hashedPassword
      });

      console.log(`✓ Created ${userData.userType}: ${userData.email}`);
    }

    console.log('\n✅ Test users created successfully!');
    console.log('\nTest Credentials:');
    console.log('=====================================');
    testUsers.forEach(user => {
      console.log(`${user.userType.padEnd(15)} | ${user.email.padEnd(25)} | password`);
    });
    console.log('=====================================\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
