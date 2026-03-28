//import Model
const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');
const sendMail = require('../utils/nodemailer')

exports.signUp = async (req, res) => {
    try {
        const OTP = Math.floor(Math.random()*1e4)
        const {fullName, password, phoneNumber, email} = req.body;

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)
        //create the user to the database
        const user = await userModel.create({
            fullName,
            email,
            phoneNumber,
            password: hashedPassword
        });

        const emailOptions = {
            email: user.email,
            subject: 'Welcome to The Curve Africa',
            html: `<!DOCTYPE html>
              <html lang="en">
                <head>
                    <title>The Curve Africa</title>
                </head>
                  <body>
                    <img src = "https://www.the-curve.africa/assets/curve1-a21fb9d4.png">
                    <h1>We are glad to welcome you to The Curve Africa, ${user.fullName} and here is your OTP ${OTP}</h1>
                    <p>This is The Curve Africa, a place of empowerment for youths through a 6 month intensive software development programming class</p>
                  </body>
              </html>`
        }

        await sendMail(emailOptions)

        //send a success response
        res.status(201).json({
            message: 'user created successfully',
            data: user
         });
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}

exports.allUsers = async(req, res)=> {
    try {
        const users = await userModel.find()
        res.status(200).json({
            message: 'All users',
            data: users
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.oneUser = async(req,res)=> {
    try {
        const {id} = req.params
        const user = await userModel.findById(id)
        if(!user){
            return res.status(404).json({
                message: 'User not found'
            })
        }
        res.status(200).json({
            message: 'User found',
            data: user
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.updateUser = async(req,res)=> {
    try {
        const {id} = req.params
        const {fullName, password, phoneNumber, email} = req.body;

        const updatedData = {
            fullName,
            email,
            phoneNumber,
            password
        }
        const updatedUser = await userModel.findByIdAndUpdate(id, updatedData, {new: true})

        if(!updatedUser){
            return res.status(404).json({
                message: 'user not found'
            })
          } 
          res.status(200).json({
            message: "user found",
            data:updatedUser
          })
     }
     catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.deleteUser =  async(req,res)=> {
    try {
        const {id} = req.params
        const user = await userModel.findByIdAndDelete(id)
        if(!user){
            return res.status(404).json({
                message: 'User not found'
            })
        }
        res.status(200).json({
            message: 'User deleted successfuly',
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}