import express from "express";
import { configDotenv } from "dotenv";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import methodOverride from "method-override";
import ejsMate from "ejs-mate";
import Event from "./Model/eventSchema.js";
import Rsvp from "./Model/rsvpSchema.js";

configDotenv({ path: [".env.local", ".env"] });
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.set("views engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

async function main() {
  await mongoose.connect(process.env.MONGO_DB);
}
main()
  .then((res) => {
    console.log("connected successfully");
  })
  .catch((e) => {
    console.log(e);
  });

app.get("/", async (req, res) => {
  let allEvent = await Event.find({});
  res.render("index.ejs", { allEvent });
});

app.put("/rsvp/:id", async (req, res) => {
  let { id } = req.params;
  let rsvp = await Rsvp.findOne({ event: id });
  let status = req.body.rsvp?.status || req.body.status;
  rsvp.status = status;
  await rsvp.save();
  res.redirect("/");
});

app.listen(process.env.PORT, () => {
  console.log(`listening at port ${process.env.PORT}`);
});
