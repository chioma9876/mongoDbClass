const express = require('express');
const PORT = 2525;

const app = express();

require('./database/database');
require('dotenv').config()
const userRouter = require('./routes/userRouter');


app.use(express.json());
app.use(userRouter);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})