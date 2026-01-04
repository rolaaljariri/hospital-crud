const joi=require("joi");
const department = require("../models/department");
const appointment = require("../models/appointment");


const creatApointment=
joi.object({
patient:joi.string().required(),
doctor:joi.string().required(),
department:joi.string().required(),
appointment:joi.date().required(),
status:joi.string().lowercase.valid('Scheduled').required(),
notes:joi.string()
});

module.exports={
    creatApointment
}