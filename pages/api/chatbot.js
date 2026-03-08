import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { question } = req.body;

    if (!question || question.trim() === '') {
      return res.status(400).json({ error: 'Question is required' });
    }

    // Load chatbot data
    const dataPath = path.join(process.cwd(), 'data', 'chatbot-data.json');
    const raw = fs.readFileSync(dataPath, 'utf-8');
    const chatbotData = JSON.parse(raw);

    // Find matching answer
    const answer = findAnswer(question, chatbotData.faqs);

    res.status(200).json({ answer });
  } catch (error) {
    console.error('Chatbot API Error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      answer: "I apologize, I couldn't process your question. Please try another one or contact directly." 
    });
  }
}

function findAnswer(question, faqs) {
  const lowerQuestion = question.toLowerCase();

  // Direct question ID matching (if user asks exact FAQ number)
  const idMatch = lowerQuestion.match(/question\s+(\d+)|#(\d+)/);
  if (idMatch) {
    const qId = parseInt(idMatch[1] || idMatch[2]);
    const faq = faqs.find(f => f.id === qId);
    if (faq) return faq.answer;
  }

  // Keyword matching - find the best match
  let bestMatch = null;
  let highestScore = 0;

  faqs.forEach(faq => {
    const keywords = extractKeywords(faq.question);
    let score = 0;

    keywords.forEach(keyword => {
      if (lowerQuestion.includes(keyword.toLowerCase())) {
        score += 2; // Higher weight for exact word matches
      }
    });

    // Also check if question contains key words from the FAQ
    const questionWords = lowerQuestion.split(/\s+/);
    const faqWords = faq.question.toLowerCase().split(/\s+/);
    
    questionWords.forEach(word => {
      if (faqWords.includes(word) && word.length > 3) {
        score += 1; // Lower weight for partial matches
      }
    });

    // Special keyword detection
    const specialMatches = {
      'experience|professional|background|work': 2,
      'skill|technology|tool|language': 3,
      'automation|framework|testing|test': 4,
      'contact|email|phone|reach': 2,
      'award|recognition|achievement': 2,
      'education|degree|university|cgpa': 2,
      'api|ui|testing approach|philosophy': 2,
      'project|interested|opportunities': 2,
      'ci/cd|pipeline|jenkins|github': 2,
      'selenium|java|cypress|uft': 3,
      'different|unique|strength': 2
    };

    Object.entries(specialMatches).forEach(([pattern, weight]) => {
      const regex = new RegExp(pattern);
      if (regex.test(lowerQuestion)) {
        score += weight;
      }
    });

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  });

  // If we found a good match, return it
  if (bestMatch && highestScore > 0) {
    return bestMatch.answer;
  }

  // Default response if no match found
  return `I didn't find a specific answer to that question. Here are some things you might want to know:\n\n• Professional Background: 2.5+ years SDET at Cognizant\n• Skills: Java, Selenium, UFT, Cypress, API Testing\n• Education: B.Tech Computer Science (CGPA: 8.8)\n• Recognition: Trailblazer Award 2024\n\nFeel free to ask me about any of these topics, or reach out directly at manikantarelangi31418@gmail.com`;
}

function extractKeywords(text) {
  // Extract meaningful words (length > 2) from text
  return text
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 2 && !['and', 'the', 'you', 'for', 'are', 'can', 'have', 'your'].includes(word));
}
