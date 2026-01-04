

const validate = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        const errorMessage = error.details.map(detail => detail.message.replace(/['"]/g, ''));
        return res.status(400).json({
            status: 'error',
            message: ('invalid request data'),
            details: errorMessage,
        });
    }
    else {

        req.body = value;
        next();
    }
};

module.exports = {
    validate
}