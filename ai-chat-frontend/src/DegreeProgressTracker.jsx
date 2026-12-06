import { useMemo, useState } from 'react'
import './DegreeProgressTracker.css'

// Create a new course with default values.
function createCourse() {
  return {
    id: crypto.randomUUID(),
    name: '',
    credits: '3',
    status: 'Planned',
  }
}

export default function DegreeProgressTracker() {
  const [requiredCredits, setRequiredCredits] = useState('30')
  const [courses, setCourses] = useState([createCourse()])

  // Update a specific course without modifying other courses.
  const updateCourse = (id, field, value) => {
    setCourses((current) =>
      current.map((course) =>
        course.id === id
          ? { ...course, [field]: value }
          : course
      )
    )
  }

  // Calculate credit totals based on course status.
  const results = useMemo(() => {
    const required = Number(requiredCredits)

    let completed = 0
    let inProgress = 0
    let planned = 0

    courses.forEach((course) => {
      const credits = Number(course.credits)

      // Ignore invalid or non-positive credit values.
      if (!Number.isFinite(credits) || credits <= 0) return

      if (course.status === 'Completed') {
        completed += credits
      } else if (course.status === 'In Progress') {
        inProgress += credits
      } else {
        planned += credits
      }
    })

    const validRequired =
      Number.isFinite(required) && required > 0
        ? required
        : 0

    const remaining = Math.max(validRequired - completed, 0)

    const progress =
      validRequired > 0
        ? Math.min((completed / validRequired) * 100, 100)
        : 0

    return {
      required: validRequired,
      completed,
      inProgress,
      planned,
      remaining,
      progress,
    }
  }, [requiredCredits, courses])

  // Reset all values to the initial state.
  const handleReset = () => {
    setRequiredCredits('30')
    setCourses([createCourse()])
  }

  return (
    <main className="degree-panel">
      <section className="degree-container">
        <header className="degree-header">
          <h1>Degree Progress Tracker</h1>
          <p>
            Track your completed courses, credits, and progress
            toward graduation.
          </p>
        </header>

        <div className="degree-requirements">
          <label htmlFor="required-credits">
            Required Credits
          </label>

          <input
            id="required-credits"
            type="number"
            min="1"
            max="300"
            step="1"
            value={requiredCredits}
            onChange={(event) =>
              setRequiredCredits(event.target.value)
            }
          />
        </div>

        <div className="degree-summary">
          <div className="degree-stat">
            <span>Required Credits</span>
            <strong>{results.required}</strong>
          </div>

          <div className="degree-stat">
            <span>Completed Credits</span>
            <strong>{results.completed}</strong>
          </div>

          <div className="degree-stat">
            <span>Remaining Credits</span>
            <strong>{results.remaining}</strong>
          </div>
        </div>

        <div className="degree-progress-card">
          <div className="degree-progress-heading">
            <h2>Degree Progress</h2>
            <strong>{results.progress.toFixed(1)}%</strong>
          </div>

          <div
            className="degree-progress-track"
            role="progressbar"
            aria-label="Degree completion progress"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={results.progress}
          >
            <div
              className="degree-progress-fill"
              style={{ width: `${results.progress}%` }}
            />
          </div>

          <p>
            {results.completed} of {results.required} required
            credits completed
          </p>
        </div>

        <div className="degree-course-section">
          <div className="degree-section-heading">
            <h2>My Courses</h2>
            <p>
              Add courses and update their completion status.
            </p>
          </div>

          <div className="degree-course-list">
            {courses.map((course, index) => (
              <div className="degree-course-row" key={course.id}>
                <label>
                  Course {index + 1}
                  <input
                    type="text"
                    placeholder="e.g. COMP 5610"
                    value={course.name}
                    onChange={(event) =>
                      updateCourse(
                        course.id,
                        'name',
                        event.target.value
                      )
                    }
                  />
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
                      updateCourse(
                        course.id,
                        'credits',
                        event.target.value
                      )
                    }
                  />
                </label>

                <label>
                  Status
                  <select
                    value={course.status}
                    onChange={(event) =>
                      updateCourse(
                        course.id,
                        'status',
                        event.target.value
                      )
                    }
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Planned">Planned</option>
                  </select>
                </label>

                <button
                  type="button"
                  className="degree-remove"
                  onClick={() =>
                    setCourses((current) =>
                      current.filter(
                        (item) => item.id !== course.id
                      )
                    )
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="degree-actions">
            <button
              type="button"
              className="degree-add"
              onClick={() =>
                setCourses((current) => [
                  ...current,
                  createCourse(),
                ])
              }
            >
              + Add Course
            </button>

            <button
              type="button"
              className="degree-reset"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </div>

        <p className="degree-note">
          This tracker provides an estimate based on manually
          entered information. Verify official degree
          requirements with your university.
        </p>
      </section>
    </main>
  )
}
