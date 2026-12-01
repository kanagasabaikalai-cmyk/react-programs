const express = require('express');
const router = express.Router();
const Format = require('../models/format');


router.post('/', async (req, res) => {
  try {
    const student = new Format(req.body);
    await student.save();

    res.status(201).send("Inserted Successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Insertion Failed");
  }
});


router.put('/updateData/:idno', async (req, res) => {
  try {
    await Format.findOneAndUpdate(
      { idno: req.params.idno },
      req.body,
      { new: true }
    );

    res.send("Updated Successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Update Failed");
  }
});

// Delete
router.delete('/del/:idno', async (req, res) => {
  try {
    await Format.findOneAndDelete({
      idno: req.params.idno
    });

    res.send("Deleted Successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Delete Failed");
  }
});

module.exports = router;