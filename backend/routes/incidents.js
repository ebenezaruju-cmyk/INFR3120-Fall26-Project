
const express = require('express');
const mongoose = require('mongoose');
const Incident = require('../models/Incident');
const requireAuth = require('../middleware/auth');

const router = express.Router();

// Only these fields can be set by the client (stops someone overwriting createdBy, etc.)
const EDITABLE_FIELDS = ['title', 'description', 'category', 'priority', 'status'];
function pickEditable(body) {
  const data = {};
  EDITABLE_FIELDS.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  return data;
}

// Rejects ids that aren't valid MongoDB ObjectIds before we query the database
function validId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid incident id' });
  }
  next();
}


router.get('/', async (req, res) => {
  try {
    // Newest first; populate swaps the user id for the creator's username
    const incidents = await Incident.find()
      .sort({ createdAt: -1 })
      .populate('createdBy', 'username');
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- READ ONE ----------
router.get('/:id', validId, async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id).populate('createdBy', 'username');
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.json(incident);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    // createdBy comes from the verified token, not from the request body
    const incident = await Incident.create({ ...pickEditable(req.body), createdBy: req.user.id });
    res.status(201).json(incident);
  } catch (err) {
    // Mongoose validation errors (missing title, bad enum value) -> 400
    const code = err.name === 'ValidationError' ? 400 : 500;
    res.status(code).json({ message: err.message });
  }
});


router.put('/:id', requireAuth, validId, async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, pickEditable(req.body), {
      new: true, // return the updated document
      runValidators: true, // apply the schema rules on update too
    });
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.json(incident);
  } catch (err) {
    const code = err.name === 'ValidationError' ? 400 : 500;
    res.status(code).json({ message: err.message });
  }
});


router.delete('/:id', requireAuth, validId, async (req, res) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    res.json({ message: 'Incident deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
