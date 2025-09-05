const mongoose = require("mongoose");
const { Schema } = mongoose;

const TrenerSchema = new Schema({
    name: { type: String, required: true },
    date: { type: String, required: true },
    country: { type: String, required: true }
  });

  
const ClubSchema = new Schema({
    _id: mongoose.Schema.Types.ObjectId,
    name: { type: String, required: true },
    date: { type: String, required: true },
    stadium: { type: String, required: true },
    capacity: { type: Number, required: true },
    logo: { type: String, required: true },
    points: { type: Number, required: true },
    gamesPlayed: { type: Number, required: true },
    wins: { type: Number, required: true },
    draws: { type: Number, required: true },
    lost: { type: Number, required: true },
    coach: { type: TrenerSchema, required: true }
  });

const ClubModel = mongoose.model('Club', ClubSchema);
module.exports =ClubModel;