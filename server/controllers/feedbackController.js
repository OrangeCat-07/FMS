const db = require('../config/db');

// Students: Submit new feedback
exports.submitFeedback = async (req, res) => {
    const { faculty_id, course_id, rating, comments } = req.body;
    const student_id = req.user.id; // From token

    try {
        await db.execute(
            'INSERT INTO feedback (student_id, faculty_id, course_id, rating, comments) VALUES (?, ?, ?, ?, ?)',
            [student_id, faculty_id, course_id, rating, comments]
        );
        res.status(201).json({ message: "Feedback submitted successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Error submitting feedback", error });
    }
};

// Faculty/Admin: View feedback
exports.getFeedback = async (req, res) => {
    try {
        let query = `
            SELECT f.*, u.username as student_name, c.course_name 
            FROM feedback f
            JOIN users u ON f.student_id = u.id
            JOIN courses c ON f.course_id = c.id
        `;
        
        // If faculty, they only see their own feedback
        if (req.user.role === 'faculty') {
            query += ' WHERE f.faculty_id = ?';
            const [results] = await db.execute(query, [req.user.id]);
            return res.json(results);
        }

        const [results] = await db.execute(query);
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: "Error fetching feedback", error });
    }
};