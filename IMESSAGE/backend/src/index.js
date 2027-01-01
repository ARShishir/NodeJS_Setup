import "dotenv/config";
import express from 'express';
import Users from './models/user.model.js';
import { connectDB } from './lib/db.js';
import { clerkMiddleware } from '@clerk/nextjs/server';
import cors from 'cors';

const app = express()
const PORT = process.env.PORT;
const FRONTEND_URL = process.env.FRONTEND_URL;



app.use(express.json());
app.use(clerkMiddleware())
app.use(cors({origin: FRONTEND_URL, credentials: true})); // Enable CORS for the frontend URL




app.get('/checkendpoint', (req, res) => {
  res.status(200).json({ message: 'Shishir Server And API Is Running!' });
});


app.listen(PORT, () => {
  connectDB();
  console.log('Shishir Server is running on PORT:', PORT)
});