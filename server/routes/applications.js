const express = require("express");
const router = express.Router();

const Application = require("../models/Application");
const auth = require("../middleware/auth");

const allowedFields = [
  "company",
  "role",
  "status",
  "appliedDate",
  "jobLink",
  "notes",
  "interviewDate",
  "interviewRound",
  "priority"
];

const getAllowedData = (body) => {
  const data = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  });

  return data;
};

router.use(auth);

// GET ALL APPLICATIONS
router.get("/", async (req, res, next) => {
  try {
    const applications = await Application.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    next(error);
  }
});

// GET SINGLE APPLICATION
router.get("/:id", async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.json(application);
  } catch (error) {
    next(error);
  }
});

// CREATE APPLICATION
router.post("/", async (req, res, next) => {
  try {
    const application = await Application.create({
      ...getAllowedData(req.body),
      user: req.user.id
    });

    res.status(201).json(application);
  } catch (error) {
    next(error);
  }
});

// UPDATE APPLICATION
router.put("/:id", async (req, res, next) => {
  try {
    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      {
        $set: getAllowedData(req.body)
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.json(application);
  } catch (error) {
    next(error);
  }
});

// DELETE APPLICATION
router.delete("/:id", async (req, res, next) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.json({
      message: "Application deleted successfully"
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;