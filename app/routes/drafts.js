const express = require("express");
const router = express.Router();
const Draft = require("../models/draft");

async function getDraftByUserId(req, res, next) {
    let draft;
    try {
        draft = await Draft.findOne({ userId: req.params.userId });
        if (draft == null) {
            return res.status(404).json({ message: "Cannot find draft for this user" });
        }
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }

    res.draft = draft;
    next();
}

router.get("/", async(req,res)=>{
    try{
        const drafts = await Draft.find();
        res.json(drafts);
    }
    catch(error){
        res.status(500).json({message : error.message});
    }
});

router.get("/:userId", getDraftByUserId, (req, res) => {
    res.json(res.draft);
});

router.post("/", async (req, res) => {
    let draft;
    try {
        draft = await Draft.findOne({ userId: req.body.userId });

        if (draft == null) {
           
            draft = new Draft({
                gk1: req.body.gk1,
                gk2: req.body.gk2,
                cb1: req.body.cb1,
                cb2: req.body.cb2,
                cb3: req.body.cb3,
                cb4: req.body.cb4,
                cm1: req.body.cm1,
                cm2: req.body.cm2,
                cm3: req.body.cm3,
                cm4: req.body.cm4,
                st1: req.body.st1,
                st2: req.body.st2,
                name: req.body.name,
                gameweekPoints: req.body.gameweekPoints,
                totalPoints: req.body.totalPoints,
                userId: req.body.userId
            });
        } else {
          
            draft.gk1 = req.body.gk1;
            draft.gk2 = req.body.gk2;
            draft.cb1 = req.body.cb1;
            draft.cb2 = req.body.cb2;
            draft.cb3 = req.body.cb3;
            draft.cb4 = req.body.cb4;
            draft.cm1 = req.body.cm1;
            draft.cm2 = req.body.cm2;
            draft.cm3 = req.body.cm3;
            draft.cm4 = req.body.cm4;
            draft.st1 = req.body.st1;
            draft.st2 = req.body.st2;
            draft.name = req.body.name;
            draft.gameweekPoints = req.body.gameweekPoints;
            draft.totalPoints = req.body.totalPoints;
        }

        const savedDraft = await draft.save();
        res.status(201).json(savedDraft);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put("/:draftId", async (req, res) => {
    try {
        const draft = await Draft.findById(req.params.draftId);
        if (!draft) {
            return res.status(404).json({ message: "Draft not found" });
        }
        draft.gk1 = req.body.gk1;
        draft.gk2 = req.body.gk2;
        draft.cb1 = req.body.cb1;
        draft.cb2 = req.body.cb2;
        draft.cb3 = req.body.cb3;
        draft.cb4 = req.body.cb4;
        draft.cm1 = req.body.cm1;
        draft.cm2 = req.body.cm2;
        draft.cm3 = req.body.cm3;
        draft.cm4 = req.body.cm4;
        draft.st1 = req.body.st1;
        draft.st2 = req.body.st2;
        draft.name = req.body.name;
        draft.gameweekPoints = req.body.gameweekPoints;
        draft.totalPoints = req.body.totalPoints;
        const updatedDraft = await draft.save();
        res.json(updatedDraft);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
router.delete("/:draftId", async (req, res) => {
    try {
        const result = await Draft.deleteOne({ _id: req.params.draftId });
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Draft not found" });
        }
        res.status(204).send(); 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;