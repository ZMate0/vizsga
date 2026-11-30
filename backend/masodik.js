const express = require("express");
const router = express.Router();

router.use(express.json());

let edzo = [
    {id: 1, nev: "Kovács Péter", specializacio: "Súlyzós edzés"},
    {id: 2, nev: "Szabó Anna", specializacio: "Személyi edzés"},
    {id: 3, nev: "Nagy Gábor", specializacio: "Csoportos edzés"}
]

router.get("/be",(req,res)=>{
    res.send(edzo);
})

router.post("/be",(req,res)=>{
    const {body} = req;
    const newCoach = {id:edzo.length+1, ...body};
    edzo.push(newCoach);
    res.status(201).send(newCoach);
})

router.put("/be/:id",(req,res)=>{
    const{id} = req.params;
    const {nev,specializacio} = req.body;
    const coachIndex = edzo.findIndex(coach => coach.id === parseInt(id));
})

module.exports = router;