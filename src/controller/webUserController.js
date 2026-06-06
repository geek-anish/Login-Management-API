// import { WebUser } from "../schema/model.js";

import { WebUser } from "../schema/model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { secretKey } from "../config.js";
import { sendEmail } from "../utils/sendMail.js";



export const createWebUserController = async (req, res, next) => {
 
  try {
     let data=req.body;
  let hashPassword = await bcrypt.hash(data.password,10)

    data={
      ...data,
        isVerifiedEmail:false,
        password:hashPassword,
    }

    let result= await WebUser.create(data)

    let info = { 
      _id:result._id,
     };
let expiryInfo = { expiresIn: "5d" }; // it must have have expiresin field

let token = jwt.sign(info, secretKey, expiryInfo);

 await sendEmail({
    
    to: data.email,
    subject: "account create",
    html: `
    <h1>your account has been created sucessfully</h1>
    <a href="http://localhost:8000/verify-email?token=${token}">
    http://localhost:8000/verify-email?token=${token}
    </a>
    `,
  });

    res.json({
    sucesss: true,
    message: "WebUser created successfully",
    data: result,
  });

  } catch (error) {

     res.json({
    sucesss: false,
    message: error.message,
  
  });
    
  }

};

export const verifyEmail =async(req, res, next) =>{

  try {
  
  let tokenString = req.headers.authorization
  let tokenArray = tokenString.split(" ")
  let token = tokenArray[1]
  
  let infoObj =await jwt.verify(token,secretKey)
  let userId = infoObj._id;

  let result= await WebUser.findByIdAndUpdate(
    userId,
    {isVerifiedEmail:true},
    {
    new: true,
  }
  );
  res.json({
    sucesss: true,
    message: "WebUser verified sucessfully",
    result: result,
  });
}
    catch (error) {
     res.json({
    sucesss: false,
    message: error.message,
  
  });
  }
}

export const loginUser =async(req, res, next) =>{
  try {
    let email=req.body.email
    let password=req.body.password

    let user=await WebUser.findOne({email:email});

    if(user)
    {
      
      if(user.isVerifiedEmail)
        {
    let password=req.body.password
      let isValidPassword=await bcrypt.compare(password,user.password)
          if(isValidPassword){

            let infoObj = { 
      _id:user._id,
     };
            let expiryInfo = { expiresIn: "365d" }; // it must have have expiresin field

let token = await jwt.sign(infoObj, secretKey, expiryInfo);

        res.json({
    sucesss: true,
    message: "WebUser login successfull",
    data: user,
    token: token,
  });



          }
          else{
            let error= new Error("credentials not match")
      throw error
          }
        }
        else{
          let error= new Error("credentials not match")
      throw error
        }

    }
    else{
      let error= new Error("credentials not found")
      throw error
    }

  } catch (error) {
    res.json({
    sucesss: false,
    message: error.message,
  
  });
  }
}

export const myProfile =async(req, res, next) =>{
  try {
    let _id = req._id

    let result = await WebUser.findById(_id)

    res.json({
    sucesss: true,
    message: "profile read sucessfully",
    data:result,
  
  });
    
  } catch (error) {
    res.json({
    sucesss: false,
    message: "unable to read profile",
  
  });
  }
}

export const updateProfile =async(req, res, next) =>{
  try {
    let _id = req._id
    let data = req.body

    delete data.email
    delete data.password

    let result = await WebUser.findByIdAndUpdate(_id,data,{new:true})

    res.json({
    sucesss: true,
    message: "profile updated sucessfully",
    data:result
  
  });

  } catch (error) {
    res.json({
    sucesss: false,
    message: error.message,
  
  });
  }

}

export const updatePassword =async(req, res, next) =>{
  try {

    let _id = req._id
    let oldPassword = req.body.oldPassword
    let newPassword = req.body.newPassword

    let data = await WebUser.findById(_id)
    let hashPassword = data.password

    let isValidPassword = await bcrypt.compare(oldPassword,hashPassword)

    if(isValidPassword){

      let newHashPassword = await bcrypt.hash(newPassword,10)
      
      let result = await WebUser.findByIdAndUpdate(_id,
        {
        password:newHashPassword,
      },
      {new:true}
    );

    res.json({
    sucesss: true,
    message: "password updated sucessfully",
    data:result,
  
  });

    }
    else{
      let error = new Error("Credentials does not match")
      throw error
    }
    
  } catch (error) {
     res.json({
    sucesss: false,
    message: error.message,
  
  });
  }

}

export const forgotPassword =async(req, res, next) =>{
  try {

    let email = req.body.email;

    let result = await WebUser.findOne({email:email});

    if(result){

       let info = { 
      _id:result._id,
     };
let expiryInfo = { expiresIn: "5d" }; // it must have have expiresin field

let token = jwt.sign(info, secretKey, expiryInfo);

 await sendEmail({
    
    to: email,
    subject: "password reset",
    html: `
    <h1>please click given link to reset your password </h1>
    <a href="http://localhost:8000/reset-password?token=${token}">
    http://localhost:8000/reset-password?token=${token}
    </a>
    `,
  });

  res.status(200).json({
    sucesss: true,
    message: " reset password link has been sent to email",
    
  });

    }
    else{
      res.status(404).json({
    sucesss: false,
    message: "email does not exist",
  
  });
    }
    
  } catch (error) {
     res.json({
    sucesss: false,
    message: error.message,
  
  });
  }

}

export const resetPassword =async(req, res, next) =>{
  try {

    let _id = req._id

    let hashPassword = await bcrypt.hash(req.body.password,10)

    let result = await WebUser.findByIdAndUpdate(
      _id,
      {
        password:hashPassword,
      },
      {new:true}
    );

    res.status(200).json({
    sucesss: true,
    message: " password reset sucessfully",
    data: result,
    
  });

    
  } catch (error) {
     res.json({
    sucesss: false,
    message: error.message,
  
  });
  }

}




export const readAllWebUserController = async (req, res, next) => {

  try {

    const result = await WebUser.find({});
  res.json({
    sucesss: true,
    message: "WebUser read successfully",
    data: result,
  });
    
  } catch (error) {
     res.json({
    sucesss: false,
    message: error.message,
  
  });
  }
};

export const webUserDetailsController = async (req, res, next) => {
  let result = await WebUser.findById(req.params.id);
  res.json({
    sucesss: true,
    message: "WebUser read sucessfully",
    result: result,
  });
};

export const updateWebUserController = async (req, res, next) => {
  let result = await WebUser.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({
    sucesss: true,
    message: "WebUser updated sucessfully",
    result: result,
  });
};

export const deleteWebUserController = async (req, res, next) => {
  let result = await WebUser.findByIdAndDelete(req.params.id);

  res.json({
    sucesss: true,
    message: "WebUser deleted sucessfully",
    result: result,
  });
};
