require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import Middlewares
const logger = require('./middleware/logger');
const validateEnrollment = require('./middleware/validateEnrollment');

// Import Routes
const coursesRouter = require('./routes/courses');

// Import Supabase
const supabase = require('./supabaseClient');

const app = express();
const PORT = process.env.PORT || 3000;

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Enroll a Student Route (defined here since it's a top level endpoint /enroll per requirements, or we can put it in a separate route file. I'll put it here to keep things simple, but using the router is fine too)
// The instruction says POST /enroll
app.post('/enroll', validateEnrollment, async (req, res) => {
    const { student_name, course_id } = req.body;

    try {
        // Check if the course exists first to avoid foreign key constraint errors
        // Optional, but good practice. The insert will fail otherwise anyway if FK doesn't exist.
        const { error } = await supabase
            .from('enrollments')
            .insert([{ student_name, course_id }]);

        if (error) throw error;

        res.status(201).json({ message: 'Enrollment successful!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Courses Routes
app.use('/', coursesRouter); // Mount the router. router has /courses and /courses/:id/enrollments

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
