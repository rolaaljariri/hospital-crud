

const joi= require("joi");

const createDepatment=
joi.object({
name:joi.string().required(),
description:joi.string(),
head:joi.string().required()
});


module.exports={
createDepatment
};