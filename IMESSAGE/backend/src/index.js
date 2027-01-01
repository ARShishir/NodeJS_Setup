import "dotenv/config";
import express from 'express';
import Users from './models/user.model.js';
import { connectDB } from './lib/db.js';
import { clerkMiddleware } from '@clerk/express'
import cors from 'cors';

import fs from 'fs';
import path from 'path';



const app = express()
const PORT = process.env.PORT;
const FRONTEND_URL = process.env.FRONTEND_URL;

const publicDir = path.join(process.cwd(), 'public');

app.use("api/webhooks/clerk",express.raw({type: "application/json"})); // Use express.raw() for the Clerk webhook route
app.use(express.json());
app.use(clerkMiddleware())
app.use(cors({origin: FRONTEND_URL, credentials: true})); // Enable CORS for the frontend URL




app.get('/health', (req, res) => {
  res.status(200).json({ message: 'Welcome to the Shishir World!' });
});


if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'),err => next(err));    
  });
}

app.listen(PORT, () => {
  connectDB();
  console.log('Shishir Server is running on PORT:', PORT)

//  if (process.env.NODE_ENV === "production") job.
//start();
  
});