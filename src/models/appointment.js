    const mongoose=require("mongoose");

    const appointmentSchema=new mongoose.Schema({
patient:{type:mongoose.Schema.Types.ObjectId,
    ref:"patient",
},
doctor:{type:mongoose.Schema.Types.ObjectId,
    ref:"Doctor",
},
department:{type:mongoose.Schema.Types.ObjectId,
    ref:"Department"
},
appointmentDate:{type:Date,required:true},
statue:{type:String,enum:["Scheduled","completed","cacelled"], required:true},
notes:{type:String},

},
{timestamps:true});

module.exports=mongoose.model("Appointment",appointmentSchema);