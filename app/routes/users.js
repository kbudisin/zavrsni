const express = require("express");
const router = express.Router();
const User = require("../models/user");

async function getUser(req, res, next) {
    let user;
    try {
      user = await User.findById(req.params.id);
      if (user == null) 
      {
        return res.status(404).json({ message: "Cannot find user" });
      }
    } 
    catch (error){
      res.status(500).json({ message: error.message });
    }
  
    res.user = user;
    next();
}

router.get("/", async(req,res)=>{
    try{
        const users = await User.find();
        res.json(users);
    }
    catch(error){
        res.status(500).json({message: error});
    }
})

router.get("/:id",getUser,(req,res)=>{res.json(users);})

router.post("/", async(req,res) =>{
    const user = new User({
        username: req.body.username,
        password: req.body.password,
        name: req.body.name,
        email: req.body.email,
        role : req.body.role,
    });
    try{
        const user2 = await user.save();
        res.status(201).json(user2);

    }
    catch(error){
        res.status(500).json({message: error.message});
    }
})
router.patch("/:id", getUser, async(req,res) =>{
    if(req.body.username != null){ res.post.username = req.body.username}
    if(req.body.password != null){ res.post.password = req.body.password}
    if(req.body.name != null){ res.post.name = req.body.name}
    if(req.body.email != null){ res.post.email = req.body.email}
    try{
        const update = await res.post.save();
        res.json(update);

    }
    catch(error){
        res.status(500).json({message: error.message});
    }
})

router.delete("/:id",getUser,async(req,res) =>{
    try{
        await res.user.deleteOne();
        res.json({message: "User deleted successfully!"});

    }
    catch(error){
        res.status(500).json({message: error.message});
    }
})
module.exports = router;