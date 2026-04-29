const db = require('./config/db');
const bcrypt = require('bcryptjs');

/**
 * Seeding script for the Feedback Management System.
 * Note: We insert Users before Courses to satisfy foreign key constraints.
 */
const seedDatabase = async () => {
    try {
        console.log("Starting database seeding...");

        // 1. Generate a single hashed password for all test accounts
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        // 2. Define Users
        // We assume the database is fresh and Faculty User will receive ID 2
        const users = [
            ['Admin User', 'admin@nitsikkim.ac.in', hashedPassword, 'admin', 'CSE'],
            ['Faculty User', 'faculty@nitsikkim.ac.in', hashedPassword, 'faculty', 'CSE'],
            ['Student User', 'student@nitsikkim.ac.in', hashedPassword, 'student', 'CSE']
        ];

        const userQuery = 'INSERT INTO users (username, email, password, role, department) VALUES ?';
        
        // Execute User insertion first
        await db.query(userQuery, [users]);
        console.log("✅ Users seeded (Admin, Faculty, Student).");

        // 3. Define Courses
        // The '2' here refers to the Faculty User inserted above
        const courses = [
            ['Database Management', 'CS301', 2], 
            ['Computer Networks', 'CS302', 2]
        ];

        const courseQuery = 'INSERT INTO courses (course_name, course_code, faculty_id) VALUES ?';
        
        // Execute Course insertion second
        await db.query(courseQuery, [courses]);
        console.log("✅ Courses seeded and linked to Faculty.");

        console.log("🚀 NIT Sikkim FMS database seeding completed successfully!");
        process.exit(0);

    } catch (err) {
        console.error("❌ Seeding failed:", err.message);
        // Tip: If you get a Foreign Key error, ensure the 'users' table is empty before running.
        process.exit(1);
    }
};

seedDatabase();