const mongoose = require("mongoose");
const { Schema } = mongoose;

const draftSchema = new Schema({
    gk1: { type: String, required: true },
    cb1: { type: String, required: true },
    cb2: { type: String, required: true },
    cb3: { type: String, required: true },
    cb4: { type: String, required: true },
    cm1: { type: String, required: true },
    cm2: { type: String, required: true },
    cm3: { type: String, required: true },
    cm4: { type: String, required: true },
    st1: { type: String, required: true },
    st2: { type: String, required: true },
    name: { type: String, required: true },
    gameweekPoints: { type: Number, required: true },
    totalPoints: { type: Number, required: true },
    userId: { type: String, required: true , unique: true},
});
const DraftModel = mongoose.model('Draft', draftSchema);
module.exports = DraftModel;