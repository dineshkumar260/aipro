const Interview = require('../models/Interview');
const User = require('../models/User');
const { generateInterviewQuestions, evaluateAnswer } = require('../services/openaiService');

const generateInterview = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user || user.skills.length === 0) {
      return res.status(400).json({ message: 'User skills not found. Please upload a resume first.' });
    }

    const questions = await generateInterviewQuestions(user.skills);
    
    const interview = await Interview.create({
      userId: user._id,
      questions,
    });

    res.status(201).json(interview);
  } catch (error) {
    res.status(500).json({ message: 'Error generating interview', error: error.message });
  }
};

const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ userId: req.user._id }).sort('-createdAt');
    res.status(200).json(interviews);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching interviews', error: error.message });
  }
};

const getInterviewDetails = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview || interview.userId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Interview not found' });
    }
    res.status(200).json(interview);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching interview', error: error.message });
  }
};

const submitAnswer = async (req, res) => {
  const { questionIndex, answerText } = req.body;
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview || interview.userId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    const questionText = interview.questions[questionIndex].questionText;
    const evaluation = await evaluateAnswer(questionText, answerText);

    interview.answers.push({
      questionIndex,
      answerText,
      score: evaluation.score,
      feedback: evaluation.feedback
    });

    // Simple overall score calculation
    const totalScore = interview.answers.reduce((acc, curr) => acc + curr.score, 0);
    interview.overallScore = Math.round(totalScore / interview.answers.length);

    if (interview.answers.length === interview.questions.length) {
      interview.status = 'completed';
    }

    await interview.save();

    res.status(200).json({ evaluation, interview });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting answer', error: error.message });
  }
};

module.exports = { generateInterview, getInterviewHistory, getInterviewDetails, submitAnswer };
