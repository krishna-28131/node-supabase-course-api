/**
 * Validate Enrollment Middleware
 * Ensures student_name and course_id exist in request body.
 */
const validateEnrollment = (req, res, next) => {
    const { student_name, course_id } = req.body;

    if (!student_name || !course_id) {
        return res.status(400).json({
            error: 'Missing required fields: student_name and course_id are required.',
        });
    }

    next();
};

module.exports = validateEnrollment;
