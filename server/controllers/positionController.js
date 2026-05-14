const TeacherPosition = require('../models/TeacherPosition');
const { v4: uuidv4 } = require('uuid');

// Get all positions
exports.getPositions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const positions = await TeacherPosition.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await TeacherPosition.countDocuments();
    const pages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: positions,
      pagination: {
        page,
        limit,
        total,
        pages
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get single position
exports.getPosition = async (req, res) => {
  try {
    const position = await TeacherPosition.findById(req.params.id);
    if (!position) {
      return res.status(404).json({
        success: false,
        message: 'Position not found'
      });
    }
    res.status(200).json({
      success: true,
      data: position
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create new position
exports.createPosition = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validate required fields
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Name is required'
      });
    }

    // Generate unique code
    let code;
    let codeExists = true;
    while (codeExists) {
      code = 'P' + uuidv4().substring(0, 8).toUpperCase();
      codeExists = await TeacherPosition.findOne({ code });
    }

    const newPosition = new TeacherPosition({
      code,
      name,
      description
    });

    await newPosition.save();

    res.status(201).json({
      success: true,
      message: 'Position created successfully',
      data: newPosition
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update position
exports.updatePosition = async (req, res) => {
  try {
    const { name, description } = req.body;

    const position = await TeacherPosition.findById(req.params.id);
    if (!position) {
      return res.status(404).json({
        success: false,
        message: 'Position not found'
      });
    }

    if (name) position.name = name;
    if (description) position.description = description;
    position.updatedAt = new Date();

    await position.save();

    res.status(200).json({
      success: true,
      message: 'Position updated successfully',
      data: position
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete position
exports.deletePosition = async (req, res) => {
  try {
    const position = await TeacherPosition.findByIdAndDelete(req.params.id);
    if (!position) {
      return res.status(404).json({
        success: false,
        message: 'Position not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Position deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
