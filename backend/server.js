require("dotenv").config();

const express = require('express')
const cors = require('cors')

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

// Routers import 
const SetupROuter = require('./Router/SetupRouter').SetupRouter;

// Router Initialization

app.use('/api/test', SetupROuter);

app.get('/', (req,res)=>{
    res.json(
        {message: "Hello from the backend!"}
    )
})

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})