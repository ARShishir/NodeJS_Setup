import "dotenv/config";
import express from 'express';
import Users from './models/user.model.js';
import { connectDB } from './lib/db.js';


const app = express()
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  connectDB();
  console.log('Shishir Server is running on PORT:', PORT)
});