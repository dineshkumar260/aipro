const express = require('express');
const multer = require('multer');
const { uploadResume } = require('../controllers/userController');
const { getUserProfile } = require('../controllers/authController');
const { protect } = require('../middlewares/auth');
const fs = require('fs');

const router = express.Router();

// Setup Multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = './uploads/';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage: storage });

router.get('/profile', protect, getUserProfile);
router.post('/upload-resume', protect, upload.single('resume'), uploadResume);

module.exports = router;
