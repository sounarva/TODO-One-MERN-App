const mongoose = require('mongoose')
const URI = process.env.MONGO_URI

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB Connected Successfully!")
    } catch(err){
        console.error(`DB Connection Failed : ${err.message}`)
        process.exit(1)
    }
}

module.exports = connectDB;