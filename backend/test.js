import mongoose from "mongoose";

const uri = "mongodb+srv://varshinimyadam1:expensetracker@cluster0.kfgnygl.mongodb.net/expense_tracker?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(uri)
  .then(() => {
    console.log("Connected!");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });