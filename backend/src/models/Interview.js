const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  questions: [{
    questionText: String,
    expectedTopics: [String],
  }],
  answers: [{
    questionIndex: Number,
    answerText: String,
    score: Number,
    feedback: String,
  }],
  overallScore: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending',
  }
}, { timestamps: true });

module.exports = mongoose.model('Interview', interviewSchema);
