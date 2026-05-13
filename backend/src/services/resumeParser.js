const fs = require('fs');
const pdfParse = require('pdf-parse');

const extractSkills = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    
    // Very basic keyword extraction for mock purposes.
    // In a real application, this would use NLP or an LLM to accurately extract skills.
    const text = data.text.toLowerCase();
    
    const commonSkills = [
      'react', 'node.js', 'express', 'mongodb', 'javascript', 'python', 
      'java', 'c++', 'html', 'css', 'sql', 'nosql', 'aws', 'docker', 
      'kubernetes', 'git', 'agile', 'machine learning', 'data structures',
      'algorithms', 'typescript', 'tailwind', 'bootstrap'
    ];

    const extractedSkills = commonSkills.filter(skill => text.includes(skill.toLowerCase()));

    // Delete the file after parsing
    fs.unlinkSync(filePath);

    return [...new Set(extractedSkills)]; // Return unique skills
  } catch (error) {
    console.error("Error parsing resume:", error);
    throw error;
  }
};

module.exports = { extractSkills };
