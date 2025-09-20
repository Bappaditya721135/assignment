import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./db/db.js";
import userRouter from "./routes/userRouter.js"
import projectRouter from "./routes/projectRouter.js";
import taskRouter from "./routes/taskRouter.js"
import  { errorHandler } from "./middleware/error.js"
import cors from "cors"



const app = express();
app.use(cors());

app.use(express.json());


app.use("/api", userRouter);
app.use("/api", projectRouter);
app.use("/api", taskRouter);

const uri = process.env.MONGODB_URI;

connectDB(uri).then(() => {
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
        console.log(`server started on port ${port}`)
    })
})


app.use(errorHandler);