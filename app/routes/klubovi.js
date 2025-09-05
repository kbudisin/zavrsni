const express = require("express");
const router = express.Router();
const Klub = require("../models/klub");

async function getKlub(req, res, next) {
    let klub;
    try {
        klub = await Klub.findById(req.params.id);
      if (klub == null) 
      {
        return res.status(404).json({ message: "Cannot find club" });
      }
    } 
    catch (error){
      res.status(500).json({ message: error.message });
    }
  
    res.klub = klub;
    next();
}

router.get("/", async(req,res)=>{
    try{
        const klubovi = await Klub.find();
        res.json(klubovi);
    }
    catch(error){
        res.status(500).json({message: error});
    }
})
router.get("/:id",getKlub,(req,res)=>{res.json(res.klub);})

router.patch("/:id", getKlub, async(req,res) =>{
  if(req.body.gamesPlayed != null){ res.klub.gamesPlayed = req.body.gamesPlayed}
  if(req.body.wins != null){ res.klub.wins = req.body.wins}
  if(req.body.draws != null){ res.klub.draws = req.body.draws}
  if(req.body.lost != null){ res.klub.lost = req.body.lost}
  if(req.body.points != null){ res.klub.points = req.body.points}
  try{
      const update = await res.klub.save();
      res.json(update);

  }
  catch(error){
      res.status(500).json({message: error.message});
  }
})

module.exports = router;