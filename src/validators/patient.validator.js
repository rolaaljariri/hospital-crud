const joi=require("joi");



const createPatientSchema=
joi.object({
    user:joi.string().hex().required(),
    dateOfBirth:joi.date().required(),
    gender:joi.string().lowercase().valid('Male','female').required()
});

const updateUserSchema=
    joi.object({
        dateOfBirth:joi.date(),
        gender:joi.string().lowercase().valid("Male","Female")
    });


    module.exports={
        createPatientSchema,
        updateUserSchema
    };





