const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const pinRoutes = require('./routes/pinRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/pins', pinRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pinterest-clone', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(()=>{
  app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
}).catch(err=>{
  console.error('Mongo connection error', err);
});
