const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/restaurantDB")
.then(()=>console.log("MongoDB Connected"));

const MenuSchema = new mongoose.Schema({
 name:String,
 price:Number
});

const Menu = mongoose.model("Menu",MenuSchema);


/* READ OPERATION */
app.get("/api/menu", async(req,res)=>{
 const items = await Menu.find();
 res.json(items);
});


/* CREATE OPERATION */
app.post("/api/menu", async(req,res)=>{
 const newItem = new Menu(req.body);
 await newItem.save();
 res.json(newItem);
});


/* UPDATE OPERATION */
app.put("/api/menu/:id", async(req,res)=>{
 const updatedItem = await Menu.findByIdAndUpdate(
  req.params.id,
  req.body,
  {new:true}
 );
 res.json(updatedItem);
});


/* DELETE OPERATION */
app.delete("/api/menu/:id", async(req,res)=>{
 await Menu.findByIdAndDelete(req.params.id);
 res.json({message:"Item deleted"});
});

app.listen(5000,()=>{
 console.log("Server running on port 5000");
});