// const mongoose = require('mongoose');
import mongoose  from "mongoose"



/**
 * Connect to MongoDB database using Mongoose
 * This function establishes a connection to the local MongoDB instance
 * and handles any potential connection errors
 */
export const connectDB = async () => {
    try {
        const connect = await mongoose.connect('mongodb://localhost:27017/movies_app')
                console.log(`mongoDB connected ${connect.connection.host}`)
    } catch (error) {
     console.log(error)   
     console.log(`mongoDB connection failed ${error.message}`)   
    }
}
     