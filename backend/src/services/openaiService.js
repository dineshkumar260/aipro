const { OpenAI } = require('openai');

const generateInterviewQuestions = async (skills) => {
  // Mock logic: if no API key is provided, return static questions
  if (!process.env.OPENAI_API_KEY) {
    return [
      { questionText: `Can you explain your experience with ${skills[0] || 'software development'}?`, expectedTopics: ['experience', 'projects'] },
      { questionText: "Describe a challenging problem you solved.", expectedTopics: ['problem-solving', 'debugging'] },
      { questionText: "How do you handle working under pressure?", expectedTopics: ['stress management', 'teamwork'] }
    ];
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  
  try {
    const prompt = `Generate 3 technical and HR interview questions for a candidate with the following skills: ${skills.join(', ')}. Format the output as a JSON array of objects with keys "questionText" and "expectedTopics" (an array of string keywords).`;
    
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error("OpenAI Error:", error);
    throw error;
  }
};

const evaluateAnswer = async (questionText, answerText) => {
  if (!process.env.OPENAI_API_KEY) {
    // Mock evaluation
    return {
      score: Math.floor(Math.random() * 5) + 5, // Random score between 5 and 9
      feedback: "Good attempt. Try to be more specific with examples."
    };
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const prompt = `Evaluate the following interview answer.\nQuestion: ${questionText}\nAnswer: ${answerText}\n\nProvide a JSON response with a "score" (out of 10) and "feedback" (suggestions for improvement).`;
    
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error("OpenAI Error:", error);
    throw error;
  }
};

module.exports = { generateInterviewQuestions, evaluateAnswer };
