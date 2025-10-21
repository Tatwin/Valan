const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Class = require('../models/Class');
const Attendance = require('../models/Attendance');

// Load env vars
dotenv.config();

// Connect to database
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Class.deleteMany();
    await Attendance.deleteMany();

    console.log('Cleared existing data');

    // Create Admin
    const admin = await User.create({
      name: 'Licet',
      email: 'licet@licord.com',
      password: 'licet123',
      role: 'admin',
      department: 'Administration',
      phoneNumber: '1234567890'
    });

    console.log('Admin created');

    // Create Teachers (Staff)
    const teachers = await User.create([
      {
        name: 'Valan',
        email: 'valan@licord.com',
        password: 'valan123',
        role: 'teacher',
        teacherId: 'T001',
        department: 'Computer Science',
        phoneNumber: '1234567891'
      },
      {
        name: 'Prof. Michael Chen',
        email: 'michael.chen@licord.com',
        password: 'teacher123',
        role: 'teacher',
        teacherId: 'T002',
        department: 'Mathematics',
        phoneNumber: '1234567892'
      },
      {
        name: 'Dr. Emily Brown',
        email: 'emily.brown@licord.com',
        password: 'teacher123',
        role: 'teacher',
        teacherId: 'T003',
        department: 'Computer Science',
        phoneNumber: '1234567893'
      }
    ]);

    console.log('Teachers created');

    // Create Classes
    const classes = await Class.create([
      {
        name: 'Data Structures and Algorithms',
        code: 'CS301',
        department: 'Computer Science',
        year: 3,
        semester: 1,
        teacher: teachers[0]._id,
        schedule: [
          { day: 'Monday', startTime: '09:00', endTime: '10:30' },
          { day: 'Wednesday', startTime: '09:00', endTime: '10:30' },
          { day: 'Friday', startTime: '09:00', endTime: '10:30' }
        ]
      },
      {
        name: 'Database Management Systems',
        code: 'CS302',
        department: 'Computer Science',
        year: 3,
        semester: 1,
        teacher: teachers[2]._id,
        schedule: [
          { day: 'Tuesday', startTime: '11:00', endTime: '12:30' },
          { day: 'Thursday', startTime: '11:00', endTime: '12:30' }
        ]
      },
      {
        name: 'Advanced Calculus',
        code: 'MATH201',
        department: 'Mathematics',
        year: 2,
        semester: 1,
        teacher: teachers[1]._id,
        schedule: [
          { day: 'Monday', startTime: '14:00', endTime: '15:30' },
          { day: 'Wednesday', startTime: '14:00', endTime: '15:30' }
        ]
      }
    ]);

    console.log('Classes created');

    // Create Students
    const students = await User.create([
      {
        name: 'Sarath',
        email: 'sarath@student.licord.com',
        password: 'sarath123',
        role: 'student',
        studentId: 'S2021001',
        department: 'Computer Science',
        phoneNumber: '9876543210',
        class: classes[0]._id
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@student.licord.com',
        password: 'student123',
        role: 'student',
        studentId: 'S2021002',
        department: 'Computer Science',
        phoneNumber: '9876543211',
        class: classes[0]._id
      },
      {
        name: 'Alex Kumar',
        email: 'alex.kumar@student.licord.com',
        password: 'student123',
        role: 'student',
        studentId: 'S2021003',
        department: 'Computer Science',
        phoneNumber: '9876543212',
        class: classes[0]._id
      },
      {
        name: 'Maria Garcia',
        email: 'maria.garcia@student.licord.com',
        password: 'student123',
        role: 'student',
        studentId: 'S2021004',
        department: 'Computer Science',
        phoneNumber: '9876543213',
        class: classes[1]._id
      },
      {
        name: 'David Lee',
        email: 'david.lee@student.licord.com',
        password: 'student123',
        role: 'student',
        studentId: 'S2021005',
        department: 'Computer Science',
        phoneNumber: '9876543214',
        class: classes[1]._id
      },
      {
        name: 'Emma Wilson',
        email: 'emma.wilson@student.licord.com',
        password: 'student123',
        role: 'student',
        studentId: 'S2022001',
        department: 'Mathematics',
        phoneNumber: '9876543215',
        class: classes[2]._id
      }
    ]);

    console.log('Students created');

    // Update classes with students
    await Class.findByIdAndUpdate(classes[0]._id, {
      students: [students[0]._id, students[1]._id, students[2]._id]
    });

    await Class.findByIdAndUpdate(classes[1]._id, {
      students: [students[3]._id, students[4]._id]
    });

    await Class.findByIdAndUpdate(classes[2]._id, {
      students: [students[5]._id]
    });

    // Create sample attendance records
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

    await Attendance.create([
      {
        class: classes[0]._id,
        date: twoDaysAgo,
        teacher: teachers[0]._id,
        records: [
          { student: students[0]._id, status: 'present', remarks: '' },
          { student: students[1]._id, status: 'present', remarks: '' },
          { student: students[2]._id, status: 'absent', remarks: 'Sick leave' }
        ],
        sessionNotes: 'Covered Introduction to Arrays'
      },
      {
        class: classes[0]._id,
        date: yesterday,
        teacher: teachers[0]._id,
        records: [
          { student: students[0]._id, status: 'present', remarks: '' },
          { student: students[1]._id, status: 'late', remarks: 'Arrived 15 mins late' },
          { student: students[2]._id, status: 'present', remarks: '' }
        ],
        sessionNotes: 'Covered Linked Lists'
      }
    ]);

    console.log('Sample attendance records created');

    console.log('\n==============================================');
    console.log('Database seeded successfully!');
    console.log('==============================================');
    console.log('\nLogin Credentials:');
    console.log('\nAdmin:');
    console.log('  Name: Licet');
    console.log('  Email: licet@licord.com');
    console.log('  Password: licet123');
    console.log('\nStaff (Teacher):');
    console.log('  Name: Valan');
    console.log('  Email: valan@licord.com');
    console.log('  Password: valan123');
    console.log('\nStudent:');
    console.log('  Name: Sarath');
    console.log('  Email: sarath@student.licord.com');
    console.log('  Password: sarath123');
    console.log('==============================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();

