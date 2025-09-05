const mongoose = require("mongoose");
const { Schema } = mongoose;

const playerSchema = new Schema({
    _id: mongoose.Schema.Types.ObjectId,
    name: { type: String, required: true },
    dateBirth: { type: Date, required: true },
    height: { type: String, required: true },
    country: { type: String, required: true },
    picture: { type: String, required: true },
    position: { type: String, required: true },
    number: { type: String, required: true },
    goals: { type: Number, required: true },
    clubId: { type: String, required: true },
    price: { type: Number, required: true },
    yc: { type: Number, required: true },
    rc: { type: Number, required: true },
    gamesPlayed: { type: Number, required: true },
    asists: { type: Number, required: true },
    totalPoints: { type: Number, required: true },
    gameWeekPoints: { type: Number, required: true }
});
const PlayerModel = mongoose.model('Player', playerSchema);
module.exports =PlayerModel;