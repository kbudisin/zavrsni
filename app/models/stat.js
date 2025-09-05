const mongoose = require("mongoose");
const { Schema } = mongoose;

const statSchema = new Schema({
    gameId: { type: String, required: true },
    playerId: { type: String, required: true },
    gameWeek: { type: Number, required: true },
    goal: { type: Number, required: true },
    asist: { type: Number, required: true },
    yc: { type: Number, required: true },
    rc: { type: Number, required: true },
    minutes: { type: Number, required: true },
});
const StatModel = mongoose.model('Stat', statSchema);
module.exports = StatModel;