import mongoose, { Schema } from "mongoose";

const eventSchema = new Schema({
  title: String,
  description: String,
  date: {
    type: Date,
    required: true,
  },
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
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

const Event = mongoose.model("Event", eventSchema);
export default Event;
