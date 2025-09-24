const mongoose = require("mongoose")

const connectDB = async() =>{
    try{
        const connect = await mongoose.connect("mongodb+srv://gopidinnearunkumar:ARUN1234%40g@arunscluster.7qlje.mongodb.net/mycontacts-backend?retryWrites=true&w=majority&appName=arunscluster")
        console.log("Database Connected", 
            connect.connection.host,
            connect.connection.name
        )

    }catch (e){
        console.log(e)
        process.exit(1)
    }
}

module.exports = connectDB