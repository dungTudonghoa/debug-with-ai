import { useState } from 'react'
import './App.css'

interface Course {
  name: string
  maxSlots: number
  registeredStudents: string[]
}

// Đăng ký 1 học viên vào khóa học, trả về true nếu đăng ký thành công
function registerStudent(course: Course, studentName: string): boolean {
  if (course.registeredStudents.length < course.maxSlots) {
    course.registeredStudents.push(studentName)
    return true
  }
  return false
}

// Trả về số chỗ còn trống của khóa học
function getAvailableSlots(course: Course): number {
  // return course.registeredStudents.length - course.maxSlots
  return course.maxSlots - course.registeredStudents.length;
}

// In ra tình trạng khóa học: tên, số đã đăng ký, số chỗ còn trống
function printCourseStatus(course: Course): string {
  const available = getAvailableSlots(course)
  const message = `📚 ${course.name} — Đã đăng ký: ${course.registeredStudents.length}/${course.maxSlots} — Còn trống: ${available}`
  console.log(message)
  return message
}

const STUDENTS = ['An', 'Bình', 'Chi']

function createInitialCourse(): Course {
  return { name: 'Vibe Coding 101', maxSlots: 2, registeredStudents: [] }
}

function App() {
  const [course, setCourse] = useState<Course>(createInitialCourse)
  const [log, setLog] = useState<string[]>([])

  const handleRegister = (studentName: string) => {
    const success = registerStudent(course, studentName)
    const message = printCourseStatus(course)
    setLog((prev) => [
      ...prev,
      `${success ? '✅' : '⛔'} Đăng ký "${studentName}" — ${message}`,
    ])

    setCourse((prev) => ({ ...prev, registeredStudents: [...prev.registeredStudents] })) // Tạo một object mới để React nhận ra state đã thay đổi
  }

  const handleReset = () => {
    setCourse(createInitialCourse())
    setLog([])
  }

  const percent = Math.min(
    100,
    Math.round((course.registeredStudents.length / course.maxSlots) * 100),
  )

  console.log(">>>hoidanit ", course)
  return (
    <section id="app">
      <header className="app-header">
        <span className="badge">🐞 Debug Demo</span>
        <h1>Quản lý đăng ký khóa học</h1>
        <p>
          Bấm nút để đăng ký học viên, quan sát kết quả rồi mở DevTools tìm
          lỗi trong <code>registerStudent</code>, <code>getAvailableSlots</code>{' '}
          và cách gọi <code>setCourse</code>.
        </p>
      </header>

      <div className="course-card">
        <div className="course-card-top">
          <h2>{course.name}</h2>
          <span className={`pill ${percent >= 100 ? 'full' : 'open'}`}>
            {percent >= 100 ? 'Đã đầy' : 'Còn chỗ'}
          </span>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>

        <div className="stats">
          <div className="stat">
            <span className="stat-value">{course.maxSlots}</span>
            <span className="stat-label">Sức chứa</span>
          </div>
          <div className="stat">
            <span className="stat-value">{course.registeredStudents.length}</span>
            <span className="stat-label">Đã đăng ký</span>
          </div>
          <div className="stat">
            <span className="stat-value">{course.maxSlots - course.registeredStudents.length}</span>
            <span className="stat-label">Còn trống</span>
          </div>
        </div>

        <div className="chips">
          {course.registeredStudents.length === 0 && (
            <span className="chip-empty">Chưa có học viên nào</span>
          )}
          {course.registeredStudents.map((name, i) => (
            <span className="chip" key={`${name}-${i}`}>
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="actions">
        {STUDENTS.map((name) => (
          <button key={name} onClick={() => handleRegister(name)}>
            Đăng ký {name}
          </button>
        ))}
        <button className="reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="console">
        <div className="console-title">Console</div>
        <div className="console-body">
          {log.length === 0 ? (
            <div className="console-placeholder">
              Chưa có log — hãy đăng ký một học viên.
            </div>
          ) : (
            log.map((line, i) => <div key={i}>{line}</div>)
          )}
        </div>
      </div>
    </section>
  )
}

export default App
