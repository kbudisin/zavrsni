const express = require("express");
const router = express.Router();
const Utakmica = require("../models/utakmica");

async function getUtakmice(req, res, next) {
    let utakmica;
    try {
        utakmica= await Utakmica.findById(req.params.id);
      if (utakmica == null) 
      {
        return res.status(404).json({ message: "Cannot find games" });
      }
    } 
    catch (error){
      res.status(500).json({ message: error.message });
    }
  
    res.utakmica = utakmica;
    next();
}
router.get("/", async(req,res)=>{
    try{
        const utakmice = await Utakmica.find();
        res.json(utakmice);
    }
    catch(error){
        res.status(500).json({message: error});
    }
})

router.get("/:id",getUtakmice,(req,res)=>{res.json(utakmice);})
module.exports = router;