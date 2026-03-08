const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');

// Get All Courses
router.get('/courses', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('courses')
            .select('*');

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Enrollments for a Course
router.get('/courses/:id/enrollments', async (req, res) => {
    const { id } = req.params;

    try {
        const { data, error } = await supabase
            .from('enrollments')
            .select('student_name, course_id')
            .eq('course_id', id);

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
