import React, { useState } from 'react';

function ExamForm({ onAddExam }) {
  const [subject, setSubject] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject || !date) return;

    const newExam = {
      id: Date.now(),
      subject,
      date
    };

    onAddExam(newExam);
    setSubject('');
    setDate('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '10px', 
      maxWidth: '400px', 
      margin: '30px auto',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center' }}>Add New Exam</h2>
      
      <input 
        type="text" 
        placeholder="Enter Subject Name" 
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        style={{ 
          padding: '10px', 
          fontSize: '16px', 
          borderRadius: '6px', 
          border: '1px solid #aaa' 
        }}
      />
      
      <input 
        type="date" 
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{ 
          padding: '10px', 
          fontSize: '16px', 
          borderRadius: '6px', 
          border: '1px solid #aaa' 
        }}
      />
      
      <button type="submit" style={{
        backgroundColor: '#007bff',
        color: '#fff',
        padding: '10px',
        border: 'none',
        borderRadius: '6px',
        fontSize: '16px',
        cursor: 'pointer'
      }}>
        Add Exam
      </button>
    </form>
  );
}

export default ExamForm;
