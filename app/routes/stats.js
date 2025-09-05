const express = require("express");
const router = express.Router();
const Stat = require("../models/stat");
const Igrac = require('../models/igrac');

router.get('/', async (req, res) => {
    try {
        const stats = await Stat.find();
        res.json(stats);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const stat = await Stat.findById(req.params.id);
        if (stat == null) {
            return res.status(404).json({ message: 'Stat not found' });
        }
        res.json(stat);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
//dohvacnje stata pomocu playerId-a
router.get('/player/:playerId', async (req, res) => {
    try {
      const stats = await Stat.findOne({ playerId: req.params.playerId });
      if (!stats) {
        return res.status(404).json({ message: 'Stat not found' });
      }
      res.json(stats);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

router.post('/', async (req, res) => {
    const stat = new Stat({
        gameId: req.body.gameId,
        playerId: req.body.playerId,
        gameWeek: req.body.gameWeek,
        goal: req.body.goal,
        asist: req.body.asist,
        yc: req.body.yc,
        rc: req.body.rc,
        minutes: req.body.minutes
    });

    try {
        const newStat = await stat.save();
        res.status(201).json(newStat);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const stat = await Stat.findById(req.params.id);
        if (stat == null) {
            return res.status(404).json({ message: 'Stat not found' });
        }

        if (req.body.gameId != null) {
            stat.gameId = req.body.gameId;
        }
        if (req.body.playerId != null) {
            stat.playerId = req.body.playerId;
        }
        if (req.body.gameWeek != null) {
            stat.gameWeek = req.body.gameWeek;
        }
        if (req.body.goal != null) {
            stat.goal = req.body.goal;
        }
        if (req.body.asist != null) {
            stat.asist = req.body.asist;
        }
        if (req.body.yc != null) {
            stat.yc = req.body.yc;
        }
        if (req.body.rc != null) {
            stat.rc = req.body.rc;
        }
        if (req.body.minutes != null) {
            stat.minutes = req.body.minutes;
        }

        const updatedStat = await stat.save();
        res.json(updatedStat);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const stat = await Stat.findById(req.params.id);
        if (stat == null) {
            return res.status(404).json({ message: 'Stat not found' });
        }

        stat.gameId = req.body.gameId;
        stat.playerId = req.body.playerId;
        stat.gameWeek = req.body.gameWeek;
        stat.goal = req.body.goal;
        stat.asist = req.body.asist;
        stat.yc = req.body.yc;
        stat.rc = req.body.rc;
        stat.minutes = req.body.minutes;
        
    
        const updatedStat = await stat.save();
        res.json(updatedStat);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
router.delete('/:id', async (req, res) => {
    try {
        const stat = await Stat.findById(req.params.id);
        if (stat == null) {
            return res.status(404).json({ message: 'Stat not found' });
        }

        await stat.remove();
        res.json({ message: 'Stat deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/initialize-stats', async (req, res) => {
    try {
       
        const players = await Igrac.find();

      
        const statPromises = players.map(player => {
            const newStat = new Stat({
                gameId: "66c4d871ade22efd20e1bc4f", 
                playerId: player._id,
                gameWeek: 3, 
                goal: 0,
                asist: 0,
                yc: 0,
                rc: 0,
                minutes: 0
            });

            return newStat.save();  
        });

       
        await Promise.all(statPromises);

        res.status(200).send('Initial stats created for all players');
    } catch (error) {
        console.error('Error initializing stats:', error);
        res.status(500).send('An error occurred while initializing stats');
    }
});

module.exports = router;