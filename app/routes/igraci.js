const express = require("express");
const router = express.Router();
const Igrac = require("../models/igrac");

async function getIgrac(req, res, next) {
    let igrac;
    try {
        igrac = await Igrac.findById(req.params.id);
      if (igrac == null) 
      {
        return res.status(404).json({ message: "Cannot find player" });
      }
    } 
    catch (error){
      res.status(500).json({ message: error.message });
    }
  
    res.igrac = igrac;
    next();
}
async function getIgracKlubID(req, res, next) {
  const klubId = req.params.klubId
  let igrac;
  try {
      igrac = await Igrac.find({idKlub : klubId});
    if (igrac == null) 
    {
      return res.status(404).json({ message: "Cannot find player" });
    }
  } 
  catch (error){
    res.status(500).json({ message: error.message });
  }

  res.igrac = igrac;
  next();
}

router.get("/", async(req,res)=>{
    try{
        const igraci = await Igrac.find();
        res.json(igraci);
    }
    catch(error){
        res.status(500).json({message: error});
    }
})
router.get("/:id",getIgrac,(req,res)=>{res.json(res.igrac);})

router.get("/:klubId",getIgracKlubID, async (req, res) => {
  res.json(res.igrac);
});

router.put('/:id', async (req, res) => {
  try {
    const playerId = req.params.id;
    const updateData = req.body;

    
    const player = await Igrac.findById(playerId);
    if (!player) {
      return res.status(404).json({ message: 'Player not found' });
    }

   
    Object.assign(player, updateData);
    
   
    if (updateData.gameWeekPoints) {
      player.gameWeekPoints = updateData.gameWeekPoints; 
    }

   
    await player.save();
    res.status(200).json(player);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/gameWeekPoints', async (req, res) => {
  try {
    const { newPoints } = req.body;
    
    await Igrac.updateMany({}, { gameWeekPoints: newPoints });
    res.status(200).json({ message: 'All players gameWeekPoints updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});
module.exports = router;