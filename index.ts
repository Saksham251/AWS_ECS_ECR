import express from "express";
const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello World from GET");
});
app.post("/",(req,res)=>{
    res.send("Hello World from POST");
});
app.listen(3000,()=>{
    console.log("Server is listening on PORT: 3000");
});