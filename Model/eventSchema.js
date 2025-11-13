import mongoose, { Schema } from "mongoose";

const eventSchema = new Schema({
  title: String,
  description: String,
  date: Date.now,
  start: {
    type: String,
    validate: {
      validator: (v) => /^\d{2}:\d{2}:\d{2}$/.test(v),
      message: (props) => `${props.value} is not a valid time`,
    },
  },
  end: {
    type: String,
    validate: {
      validator: (v) => /^\d{2}:\d{2}:\d{2}$/.test(v),
      message: (props) => `${props.value} is not a valid time`,
    },
  },
  location: String,
});

const Event = mongoose.model("Event", eventSchema);
export default Event;
