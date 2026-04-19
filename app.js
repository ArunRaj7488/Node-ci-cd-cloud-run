import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.get('/test', (req, res) => {
    res.send(`Hello World  version 1.0.1! ${process.env.ENV}`);
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});