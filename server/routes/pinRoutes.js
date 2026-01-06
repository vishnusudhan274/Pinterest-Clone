const router = require("express").Router();
const multer = require("multer");
const Pin = require("../models/Pin");

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), async (req, res) => {
  const pin = new Pin({
    title: req.body.title,
    image: req.file.filename,
    user: req.body.user
  });
  await pin.save();
  res.json(pin);
});

router.get("/", async (req, res) => {
  const pins = await Pin.find();
  res.json(pins);
});

module.exports = router;
