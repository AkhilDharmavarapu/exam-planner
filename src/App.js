import React, { useState, useEffect, useRef } from 'react';
import ExamForm from './components/ExamForm';
import ExamCard from './components/ExamCard';

function App() {
  const [exams, setExams] = useState([]);
  const bottomRef = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    const storedExams = localStorage.getItem('examList');
    if (storedExams) {
      setExams(JSON.parse(storedExams));
    }
  }, []);

  // Save to localStorage on update
  useEffect(() => {
    localStorage.setItem('examList', JSON.stringify(exams));
  }, [exams]);

  // Scroll to bottom when a new exam is added
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [exams]);

  const addExam = (newExam) => {
    setExams([...exams, newExam]);
  };

  const deleteExam = (idToDelete) => {
    setExams(exams.filter((exam) => exam.id !== idToDelete));
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(to right, #667eea, #764ba2)',
        padding: '40px 20px',
        fontFamily: 'Segoe UI, sans-serif',
        color: '#fff',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '10px' }}>
          📚 Exam Planner & Countdown
        </h1>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', marginBottom: '30px' }}>
          Plan smart. Stay on top of your deadlines.
        </p>

        <ExamForm onAddExam={addExam} />

        <div style={{ marginTop: '40px' }}>
          {exams.length === 0 ? (
            <p style={{ textAlign: 'center' }}>No exams added yet. Start planning!</p>
          ) : (
            exams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} onDelete={deleteExam} />
            ))
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}

export default App;
