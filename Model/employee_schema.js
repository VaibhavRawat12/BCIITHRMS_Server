let mongoose=require("mongoose");

let employee_schema = mongoose.Schema({
    empid:{
        type:String,
        required:true
    },
    empName:{
        type:String,
        required:true
    },
    empEmail:{
        type:String,
        required:true
    },
    empPhone:{
        type:Number,
        required:true
    },
    empAddress:{
        type:String,
        required:true
    },
    empDOB:{
        type:Date,
        required:true
    },
    empJoiningDate:{
        type:Date,
        required:true
    },
    empDepartment:{
        type:String,
        required:true
    },
    empDesignation:{
        type:String,
        required:true
    },
    empImage:{
        type:String,
        required:false
    },
});

let employee_data=mongoose.model("employee_data",employee_schema);

module.exports = employee_data;