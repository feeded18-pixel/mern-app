const router = require('express').Router();
const Item = require('../models/item.model');

// GET all items
router.get('/', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// ADD item
router.post('/add', async (req, res) => {
  const newItem = new Item(req.body);
  await newItem.save();
  res.json("Added");
});

module.exports = router;    