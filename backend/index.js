import express from 'express';
import cors from "cors";
import "dotenv/config";
import { connectDB } from './config/db.js';


const app = express();
const port = 4000;

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

//DB
connectDB();

// Routes


app.get("/", (req, res) => {
  return res.send("api working")
});

app.listen(port, () => {
  console.log('server started on http://localhost:',{port})

})
