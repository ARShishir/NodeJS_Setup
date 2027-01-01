import mongoose from 'mongoose';

export async function connectDB() {
    try {
        const mongoUrl = process.env.MONGO_URL;
        if (!mongoUrl) {
            throw new Error('MONGO_URL is not defined in environment variables');
        }
       const connection = await mongoose.connect(mongoUrl);

        console.log('Connected to MongoDB', connection.connection.host);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1); // Exit the process with failure   
        
    }


}
