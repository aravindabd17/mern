const express=require("express");
const dotenv=require("dotenv");
const mongoose=require("mongoose");
const cors=require("cors");
const app=express();
const authRoutes=require("./routes/authRoutes");
const postRoutes=require("./routes/postRoutes");
const resumeRoutes=require("./routes/resumeRoutes");
const taskRoutes=require("./routes/taskRoutes");
const noteRoutes=require("./routes/noteRoutes");
const path=require("path");


dotenv.config();
app.use(cors());
app.use(express.json());
app.use("/api/user",authRoutes);
app.use("/api/post",postRoutes);
app.use("/api/tasks",taskRoutes);
app.use("/api/notes",noteRoutes);

app.use("/uploads",express.static(path.join(__dirname,"uploads")));
app.use("/api/resume",resumeRoutes);

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("Mongodb connected"));

app.listen(process.env.PORT,()=>{
    console.log(`Server running at the PORT ${process.env.PORT}`);
})

