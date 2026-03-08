import Hero from '../components/Hero'
import Highlights from '../components/Highlights'
import Timeline from '../components/Timeline'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Impact from '../components/Impact'
import ChatBot from '../components/ChatBot'
import fs from 'fs'
import path from 'path'

export default function Home({ timeline, suggestedQuestions = [] }){
  const highlights = [
    { title: 'Low-cost automation solutions', detail: 'Independently delivered automation to resolve project defects and improve product quality.' },
    { title: '90% faster validation', detail: 'Reduced execution and validation time by 90% through automation.' },
    { title: 'Trailblazer Award (2024)', detail: 'Awarded at Cognizant for pioneering automation initiatives.' }
  ]

  return (
    <main>
      {/* Hero Section - First Impression */}
      <Hero name="Sai Manikanta Relangi" title="Software Developer — SDET" tagline="Automation, Test Engineering, and Reliable Delivery" />
      
      {/* Impact Stats - Quick Credentials */}
      <Impact />
      
      {/* Skills Section - Technical Match */}
      <Skills />
      
      {/* Highlights - Quick Career Summary */}
      <Highlights items={highlights} />
      
      {/* Projects - Key Accomplishments */}
      <Projects />
      
      {/* Timeline - Detailed Career Journey */}
      <Timeline items={timeline.items} />
      
      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white border-t border-gray-200">
        <div className="container max-w-6xl">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              Let's Connect
            </h2>
            <p className="text-gray-600 mb-10 text-lg">Interested in working together? Feel free to reach out.</p>
            
            <div className="space-y-4">
              <a 
                href="mailto:manikantarelangi31418@gmail.com" 
                className="block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition shadow-sm hover:shadow-md"
              >
                ✉️ Email: manikantarelangi31418@gmail.com
              </a>
              <a 
                href="tel:+919110323256" 
                className="block px-6 py-3 border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-semibold rounded-lg transition"
              >
                📱 Phone: +91 9110323256
              </a>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-10 bg-gray-900 text-white">
        <div className="container max-w-6xl text-center">
          <div className="mb-6 flex gap-8 justify-center">
            <a href="https://www.linkedin.com/in/saimanikanta-relangi/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white font-semibold transition flex items-center gap-2">
              <span>🔗</span> LinkedIn
            </a>
            <a href="https://github.com/saiman31418" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white font-semibold transition flex items-center gap-2">
              <span>💻</span> GitHub
            </a>
          </div>
          <div className="border-t border-gray-700 pt-6 text-sm text-gray-400">
            <p>© 2024 Sai Manikanta Relangi. All rights reserved.</p>
          </div>
        </div>
      </footer>
      
      {/* Recruiter ChatBot - Floating Widget */}
      <ChatBot suggestedQuestions={suggestedQuestions} />
    </main>
  )
}

export async function getStaticProps(){
  const dataPath = path.join(process.cwd(), 'data', 'timeline.json')
  const raw = fs.readFileSync(dataPath, 'utf-8')
  const timeline = JSON.parse(raw)

  // Load chatbot suggested questions
  const chatbotPath = path.join(process.cwd(), 'data', 'chatbot-data.json')
  const chatbotRaw = fs.readFileSync(chatbotPath, 'utf-8')
  const chatbotData = JSON.parse(chatbotRaw)

  // NOTE: later replace this with Sanity fetch using `lib/sanity.js` and GROQ queries

  return { props: { timeline, suggestedQuestions: chatbotData.suggestedQuestions } }
}
