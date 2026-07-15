let emp_data = require("../Model/employee_schema")
let PostEmployeeApi = async (req, res) => {
    let {
        empId,
        empid,
        empName,
        empEmail,
        empPhone,
        empDateOfBirth,
        empDOB,
        empAddress,
        empDateOfJoining,
        empJoiningDate,
        empDepartment,
        empDesignation
    } = req.body;
    try {
        let payload = {
            empid: empid || empId,
            empName,
            empEmail,
            empPhone,
            empAddress,
            empDOB: empDOB || empDateOfBirth,
            empJoiningDate: empJoiningDate || empDateOfJoining,
            empDepartment,
            empDesignation
        };

        let data = await new emp_data(payload).save();
        return res
            .status(201)
            .json({ success: true, message: "Employee added successfully" })
    }
    catch (error) {
        console.log(error)
        if (error.name === 'ValidationError') {
            let details = Object.keys(error.errors).map(k => ({ field: k, message: error.errors[k].message }));
            return res.status(400).json({ success: false, message: 'Validation failed', errors: details });
        }
        return res
            .status(500)
            .json({ success: false, message: "Internal server error" })

    }

}
let Login = async (req, res) => {
    let { name, email } = req.body;
    try {
        let existing_emp = await emp_data.findOne({ email: email })
        if (!emp) {
            return res
                .status(404)
                .json({ status: false, message: "Emp not found" });
        }
        let matched_email = await bcrypt.compare(password, existing_user.password)
        if (!matched_password) {
            return res
                .status(400)
                .json({ sucess: false, message: "Invalid credentials" })
        }
        let token = jwt.sign({ email: existing_user.email }, SECRET_KEY);
        if (existing_user)
            return res
                .status(200)
                .json({
                    sucess: true,
                    message: "Login successfully",
                    token: token
                })
    }
    catch (error) {

    }
}
let getEmployeeApi = async (req, res) => {
    try {
        let data = await emp_data.find();
        return res
            .status(200)
            .json({ success: true, message: "Data get sucessfully ", data: data })
    }
    catch (error) {
        console.log(error)
        return res
            .status(500)
            .json({ success: false, message: "Internal server error" })
    }
}
let UpdateEmployeeApi = async (req, res) => {
    console.log(req.body);
    
    let empImage = req.files ? req.files.empImage[0].filename : null;

    let { empId, empName, empEmail, empPhone, empDateOfBirth, empAddress, empDateOfJoining, empDepartment, empDesignation } = req.body;
    try {
        let existing_emp = await emp_data.findOne({ empEmail: empEmail })
        if (!existing_emp) {
            return res
                .status(404)
                .json({ sucess: false, message: "Emp not found" })
        }

        if (req.files && empImage) {

            let update_employee_image = await emp_data.updateOne(
                { empEmail: empEmail },
                {
                    $set: {
                        empImage: empImage
                    },
                },
            );

        }
        let update_emp = await emp_data.updateOne({ empEmail: empEmail }, {
            $set: {
                empId: empId,
                empName: empName,
                empEmail: empEmail,
                empPhone: empPhone,
                empDateOfBirth: empDateOfBirth,
                empAddress: empAddress,
                empDateOfJoining: empDateOfJoining,
                empDepartment: empDepartment,
                empDesignation: empDesignation,
            }
        })
        return res
            .status(200)
            .json({ sucess: true, message: "record updated sucessfully" })
    }
    catch (error) {
        return res
            .status(500)
            .json({ success: false, message: "Server Error" })

    }
}

let UpdateEmployeeApiByID = async (req, res) => {
    console.log(req.body);
    console.log(req.params);
    let { id } = req.params;
    let {
        empId,
        empName,
        empEmail,
        empPhone,
        empDateOfBirth,
        empAddress,
        empDateOfJoining,
        empDepartment,
        empDesignation

    } = req.body;

    try {
        let update_employee = await emp_data.findByIdAndUpdate(
            id, {
            empId: empId,
            empName: empName,
            empEmail: empEmail,
            empPhone: empPhone,
            empDateOfBirth: empDateOfBirth,
            empAddress: empAddress,
            empDateOfJoining: empDateOfJoining,
            empDepartment: empDepartment,
            empDesignation: empDesignation,
        });

        if (!update_employee) {
            return res
                .status(404)
                .json({ sucess: false, message: "Record not found" })
        }
        return res
            .status(200)
            .json({ sucess: true, message: "Data updated sucessfully" })

    }
    catch (error) {
        return res
            .status(500)
            .json({ sucess: false, message: "Something went wrong" })

    }

}

let DeleteEmployeeApiByID = async (req, res) => {
    let { id } = req.params;
    console.log(id)

    try {
        let delete_employee = await emp_data.findByIdAndDelete(id)

        if (!delete_employee) {
            return res
                .status(404)
                .json({ sucess: false, message: "Record not found" })
        }
        return res.status(200).json({ sucess: true, message: "Data deleted sucessfully" })

    } catch (error) {
        return res.status(500).json({ sucess: false, message: "Something went wrong" })

    }
}

module.exports = { PostEmployeeApi, getEmployeeApi, UpdateEmployeeApi, UpdateEmployeeApiByID, DeleteEmployeeApiByID };