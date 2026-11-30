const express = require("express")
const app = express()

app.get("/",(req,res)=>{
    res.send("Első oldal")
})
app.get("/masodik",(req,res)=>{
    res.render("belso.ejs")
})

const PORT = 3000;
app.listen(PORT,()=>{
    console.log("Szerver fut")
})