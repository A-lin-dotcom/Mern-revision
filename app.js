const express= require('express');
const mongoose= require('mongoose');
const dotenv= require('dotenv');
const cors= require('cors');

dotenv.config();

const app= express();
app.use(cors());
// Middleware
app.use(express.json());

const taskRoutes = require("./routes/taskRoutes");

app.use("/api/tasks", taskRoutes);

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");

        app.listen(process.env.PORT || 3000, () => {
            console.log("Server running");
        });
    } catch (error) {
        console.log("Database connection failed:", error.message);
    }
}

startServer();