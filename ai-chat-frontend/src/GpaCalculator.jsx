import { useMemo, useState } from 'react'
import './GpaCalculator.css'

// Default 4.0 grading scale.
// Adjust this mapping if the university uses a different scale.
const GRADE_POINTS = {
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7,
  'C+': 2.3,
  'C': 2.0,
  'C-': 1.7,
  'D+': 1.3,
  'D': 1.0,
  'F': 0.0,
}

const createCourse = () => ({
  id: crypto.randomUUID(),
  name: '',
  grade: 'A',
  credits: '3',
})

export default function GpaCalculator() {
  const [courses, setCourses] = useState([createCourse()])

  // Update only the selected course field.
  const updateCourse = (id, field, value) => {
    setCourses((current) =>
      current.map((course) =>
        course.id === id ? { ...course, [field]: value } : course
      )
    )
  }

  // Calculate a credit-weighted GPA.
  const results = useMemo(() => {
    let totalPoints = 0
    let totalCredits = 0

    courses.forEach((course) => {
      const credits = Number(course.credits)

      // Ignore empty, invalid, and zero-credit rows.
      if (!Number.isFinite(credits) || credits <= 0) return

      totalPoints += GRADE_POINTS[course.grade] * credits
      totalCredits += credits
    })

    return {
      credits: totalCredits,
      gpa: totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00',
    }
  }, [courses])

  return (
    <main className="gpa-panel">
      <section className="gpa-container">
        <header className="gpa-header">
          <h1>GPA Calculator</h1>
          <p>Calculate your GPA using course grades and credit hours.</p>
        </header>

        <div className="gpa-summary">
          <div>
            <span>Calculated GPA</span>
            <strong>{results.gpa}</strong>
          </div>
          <div>
            <span>Total Credits</span>
            <strong>{results.credits}</strong>
          </div>
        </div>

        <div className="gpa-course-list">
          {courses.map((course, index) => (
            <div className="gpa-course-row" key={course.id}>
              <label>
                Course {index + 1}
                <input
                  type="text"
                  value={course.name}
                  placeholder="e.g. COMP 5610"
                  onChange={(event) =>
                    updateCourse(course.id, 'name', event.target.value)
                  }
                />
              </label>

              <label>
                Grade
                <select
                  value={course.grade}
                  onChange={(event) =>
                    updateCourse(course.id, 'grade', event.target.value)
                  }
                >
                  {Object.keys(GRADE_POINTS).map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Credits
                <input
                  type="number"
                  min="0"
                  max="30"
                  step="0.5"
                  value={course.credits}
                  onChange={(event) =>
                    updateCourse(course.id, 'credits', event.target.value)
                  }
                />
              </label>

              <button
                type="button"
                className="gpa-remove"
                onClick={() =>
                  setCourses((current) =>
                    current.filter((item) => item.id !== course.id)
                  )
                }
                aria-label={`Remove course ${index + 1}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="gpa-actions">
          <button
            type="button"
            className="gpa-add"
            onClick={() => setCourses((current) => [...current, createCourse()])}
          >
            + Add Course
          </button>

          <button
            type="button"
            className="gpa-reset"
            onClick={() => setCourses([createCourse()])}
          >
            Reset
          </button>
        </div>

        <p className="gpa-note">
          This calculator provides an estimate based on a standard 4.0 scale.
          Check your university&apos;s grading policy for official GPA calculations.
        </p>
      </section>
    </main>
  )
}