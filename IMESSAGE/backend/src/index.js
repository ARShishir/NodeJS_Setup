
import express from 'express';
import dotenv from 'dotenv';
import Users from './models/user.model';

dotenv.config();

console.log("MONGO_URL:", process.env.MONGO_URL);
const PORT = process.env.PORT;


const app = express()

app.listen(PORT, () => {
  console.log('Shishir Server is running on PORT:',PORT)
});


