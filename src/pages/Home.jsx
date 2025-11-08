import React, { useState } from 'react'
import { courses as data } from '../data/courses.js'
import CourseCatalog from '../components/CourseCatalog.jsx'
import LessonViewer from '../components/LessonViewer.jsx'
import Quiz from '../components/Quiz.jsx'

const Home = () => {
  const [course, setCourse] = useState(null)
  const [quizFor, setQuizFor] = useState(null)

  if (quizFor) return <Quiz courseId={quizFor} onClose={() => setQuizFor(null)} />
  if (course) return <LessonViewer course={course} onClose={() => setCourse(null)} onQuiz={setQuizFor} />

  return (
    <div>
      <div className="text-center mb-4">
        <h1 className="mb-1">Aprende Matemáticas con claridad</h1>
        <p className="text-muted">Desde bachillerato hasta universidad, a tu ritmo.</p>
      </div>
      <CourseCatalog courses={data} onOpen={setCourse} />
    </div>
  )
}

export default Home
