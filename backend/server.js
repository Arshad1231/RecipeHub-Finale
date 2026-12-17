const dotenv = require('dotenv')
const path = require('path')

const express = require('express')
const cors = require('cors')

const app = express();

// Middleware
dotenv.config({
  path:path.resolve(__dirname, '../.env')
})
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());



// Routers import 
const SetupROuter = require('./Router/SetupRouter').SetupRouter;
const AuthRouter = require('./Router/AuthRouter').AuthRouter;


// Router Initialization

app.use('/api/test', SetupROuter);
app.use('/api/user', AuthRouter);


app.get('/', (req,res)=>{
    res.json(
        {message: "Hello from the backend!"}
    )
})

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})