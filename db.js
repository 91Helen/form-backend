const mongoose = require('mongoose');

mongoose.set('strictQuery', false);

mongoose.connect(process.env.MONGODB_LINK)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));
