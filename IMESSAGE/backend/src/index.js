
import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

console.log("DB_URL:", process.env.DB_URL);
const PORT = process.env.PORT;


const app = express()

app.listen(PORT, () => {
  console.log('Shishir Server is running on PORT:',PORT)
});

