const User = require('../models/User');
const { extractSkills } = require('../services/resumeParser');

const uploadResume = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  try {
    const skills = await extractSkills(req.file.path);
    
    // Update user profile with extracted skills
    const user = await User.findById(req.user._id);
    if (user) {
      // Merge unique skills
      user.skills = [...new Set([...user.skills, ...skills])];
      await user.save();
      
      res.status(200).json({ 
        message: 'Resume parsed successfully', 
        skills: user.skills 
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error processing resume', error: error.message });
  }
};

module.exports = { uploadResume };
