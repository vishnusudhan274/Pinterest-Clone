const Pin = require('../models/Pin');
const path = require('path');

exports.getPins = async (req, res) => {
  try{
    const pins = await Pin.find().populate('postedBy', 'name');
    res.json(pins);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createPin = async (req, res) => {
  try{
    const { title, about, destination, category } = req.body;
    let imagePath = '';
    if(req.file){
      imagePath = `/uploads/${req.file.filename}`;
    }
    const pin = await Pin.create({ title, about, destination, category, image: imagePath, postedBy: req.userId });
    res.json(pin);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};
