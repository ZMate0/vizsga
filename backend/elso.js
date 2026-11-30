const express = require("express");
const router = express.Router();

router.use(express.json());

let edzo = [
    {id: 1, nev: "Kovács Péter", specializacio: "Súlyzós edzés"},
    {id: 2, nev: "Szabó Anna", specializacio: "Személyi edzés"},
    {id: 3, nev: "Nagy Gábor", specializacio: "Csoportos edzés"}
]

module.exports = router;