const express = require("express");
const app = express();

const elso = require("./backend/elso.js")
app.use("/elso",elso);

const masodik = require("./backend/masodik.js");
app.use("/masodik", masodik);

const PORT = 3000;
app.listen(PORT,()=>{
    console.log("A szerver fut");
})