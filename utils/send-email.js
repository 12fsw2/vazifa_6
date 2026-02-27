const nodemailer = require("nodemailer")
const CustomErrorHandler = require("../error/custom-error.handler")

async function sendMessage(code, email) {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "dushamboyevabror@gmail.com",
                pass: process.env.GOOGLE_PASS
            }
        })

        await transporter.sendMail({
           subject: "Lesson",
           from: "dushamboyevabror@gmail.com",
           to: email,
           text: `
           
           ` 
        })

    }catch(error) {
        throw CustomErrorHandler.InternalServerError(error.message)
    }
}

module.exports = sendMessage