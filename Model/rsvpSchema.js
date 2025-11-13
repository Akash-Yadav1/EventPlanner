import mongoose, { Schema } from "mongoose";

const rsvpSchema = new Schema({
  event: {
    type: Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: String,
    enum: ["Going", "Maybe", "Deny"],
    required: true,
  },
});

rsvpSchema.index({ event: 1, user: 1 }, { unique: true });

const Rsvp = mongoose.model("Rsvp", rsvpSchema);
export default Rsvp;
