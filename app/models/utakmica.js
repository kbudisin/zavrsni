const mongoose = require("mongoose");
const { Schema } = mongoose;

const UtakmicaSchema = new Schema({
    gameWeek: { type: Number, required: true },
    homeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Klub', required: true },
    awayId: { type: mongoose.Schema.Types.ObjectId, ref: 'Klub', required: true },
    gameTime: { type: String, required: true },
    gameDate: { type: Date, required: true },
    homeGoals: { type: Number, required: true },
    awayGoals: { type: Number, required: true }
  });
const UtakmicaModel = mongoose.model('Game', UtakmicaSchema);
module.exports =UtakmicaModel;