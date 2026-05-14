const Teacher = require('../models/Teacher');
const TeacherPosition = require('../models/TeacherPosition');
const { v4: uuidv4 } = require('uuid');

// Get all teachers with pagination
exports.getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const teachers = await Teacher.find()
      .populate('positionId', 'code name')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Teacher.countDocuments();
    const pages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: teachers,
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

// Get single teacher
exports.getTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id).populate('positionId');
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      });
    }
    res.status(200).json({
      success: true,
      data: teacher
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create new teacher
exports.createTeacher = async (req, res) => {
  try {
    const { name, email, phone, address, status, education, positionId } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !positionId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, email, phone, positionId'
      });
    }

    // Check if email already exists
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }

    // Check if position exists
    const position = await TeacherPosition.findById(positionId);
    if (!position) {
      return res.status(400).json({
        success: false,
        message: 'Position not found'
      });
    }

    // Generate unique code
    let code;
    let codeExists = true;
    while (codeExists) {
      code = 'T' + uuidv4().substring(0, 8).toUpperCase();
      codeExists = await Teacher.findOne({ code });
    }

    const newTeacher = new Teacher({
      code,
      name,
      email,
      phone,
      address,
      status: status || 'active',
      education,
      positionId
    });

    await newTeacher.save();
    await newTeacher.populate('positionId', 'code name');

    res.status(201).json({
      success: true,
      message: 'Teacher created successfully',
      data: newTeacher
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update teacher
exports.updateTeacher = async (req, res) => {
  try {
    const { name, email, phone, address, status, education, positionId } = req.body;

    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      });
    }

    // Check if email already exists (excluding current teacher)
    if (email && email !== teacher.email) {
      const existingTeacher = await Teacher.findOne({ email });
      if (existingTeacher) {
        return res.status(400).json({
          success: false,
          message: 'Email already exists'
        });
      }
    }

    // Check if position exists
    if (positionId) {
      const position = await TeacherPosition.findById(positionId);
      if (!position) {
        return res.status(400).json({
          success: false,
          message: 'Position not found'
        });
      }
    }

    // Update fields
    if (name) teacher.name = name;
    if (email) teacher.email = email;
    if (phone) teacher.phone = phone;
    if (address) teacher.address = address;
    if (status) teacher.status = status;
    if (education) teacher.education = education;
    if (positionId) teacher.positionId = positionId;
    teacher.updatedAt = new Date();

    await teacher.save();
    await teacher.populate('positionId', 'code name');

    res.status(200).json({
      success: true,
      message: 'Teacher updated successfully',
      data: teacher
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete teacher
exports.deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Teacher deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
