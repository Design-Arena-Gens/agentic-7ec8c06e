'use client'

import { useState } from 'react'

type Question = {
  id: number
  left: { label: string; image: string }
  right: { label: string; image: string }
}

const questions: Question[] = [
  {
    id: 1,
    left: { label: 'Mercedes', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop' },
    right: { label: 'Baby', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&h=600&fit=crop' }
  },
  {
    id: 2,
    left: { label: 'Career Success', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=600&fit=crop' },
    right: { label: 'Travel Adventure', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop' }
  },
  {
    id: 3,
    left: { label: 'Luxury House', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop' },
    right: { label: 'Close Friends', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop' }
  },
  {
    id: 4,
    left: { label: 'Gourmet Food', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop' },
    right: { label: 'Home Cooking', image: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=800&h=600&fit=crop' }
  },
  {
    id: 5,
    left: { label: 'City Life', image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop' },
    right: { label: 'Nature Retreat', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop' }
  },
  {
    id: 6,
    left: { label: 'Recognition', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop' },
    right: { label: 'Inner Peace', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop' }
  },
  {
    id: 7,
    left: { label: 'Innovation', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop' },
    right: { label: 'Tradition', image: 'https://images.unsplash.com/photo-1476234251651-f353703a034d?w=800&h=600&fit=crop' }
  }
]

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const handleChoice = (choice: string) => {
    const newAnswers = [...answers, choice]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const restart = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (showResults) {
    return (
      <div className="container">
        <div className="survey-card">
          <div className="results-container">
            <h1 className="results-title">Your Life Preferences</h1>
            <p className="results-subtitle">Here's what you chose:</p>
            <div className="results-list">
              {questions.map((q, index) => (
                <div key={q.id} className="result-item">
                  <span className="result-question">Question {index + 1}</span>
                  <span className="result-answer">{answers[index]}</span>
                </div>
              ))}
            </div>
            <button className="restart-button" onClick={restart}>
              Take Survey Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="container">
      <div className="survey-card">
        <div className="header">
          <h1 className="title">What Do You Want?</h1>
          <p className="subtitle">Discover what you truly desire in life</p>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="question-counter">
          Question {currentQuestion + 1} of {questions.length}
        </div>

        <div className="choices-container">
          <div
            className="choice-card"
            onClick={() => handleChoice(question.left.label)}
          >
            <img
              src={question.left.image}
              alt={question.left.label}
              className="choice-image"
            />
            <div className="choice-label">
              I prefer {question.left.label}
            </div>
          </div>

          <div
            className="choice-card"
            onClick={() => handleChoice(question.right.label)}
          >
            <img
              src={question.right.image}
              alt={question.right.label}
              className="choice-image"
            />
            <div className="choice-label">
              I prefer {question.right.label}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
