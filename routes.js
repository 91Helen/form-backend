const express = require('express');
const Letter = require('./Letter');
const router = express.Router();

router.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

router.post('/', (req, res) => {
  const newLetter = new Letter(req.body);

  newLetter.save()
    .then(() => {
      res.sendFile(__dirname + '/answer.html');
    })
    .catch(err => {
      console.error(err);
      res.status(500).send('Error saving message');
    });
});

module.exports = router;
