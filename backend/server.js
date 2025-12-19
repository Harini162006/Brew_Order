import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());


mongoose
  .connect(
    "mongodb+srv://cafe:ORffQn1vpp3TiOOU@cluster0.thrfa8a.mongodb.net/cafeDB"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));


app.get("/", (req, res) => {
  res.send("Backend is running");
});


app.use("/api/orders", orderRoutes);


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
