import React from 'react';

function ExamCard({ exam, onDelete }) {
  const { id, subject, date } = exam;

  const calculateDaysLeft = () => {
    const today = new Date();
    const examDate = new Date(date);
    const diffTime = examDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = calculateDaysLeft();
  const isToday = daysLeft === 0;
  const isOverdue = daysLeft < 0;

  const cardColor = isOverdue
    ? '#ff6b6b'
    : isToday
    ? '#ffa502'
    : '#2ed573';

  const statusText = isOverdue
    ? 'Missed'
    : isToday
    ? 'Today!'
    : `${daysLeft} day${daysLeft > 1 ? 's' : ''} left`;

  return (
    <div
      style={{
        backgroundColor: '#fff',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        padding: '20px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#333',
        transition: 'transform 0.2s ease-in-out',
      }}
    >
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '0 0 8px', fontSize: '1.3rem', fontWeight: '600' }}>{subject}</h3>
        <p style={{ margin: '0', fontSize: '0.95rem', color: '#555' }}>
          📅 Exam Date: <strong>{new Date(date).toDateString()}</strong>
        </p>
      </div>

      <div
        style={{
          minWidth: '120px',
          textAlign: 'center',
          backgroundColor: cardColor,
          color: '#fff',
          borderRadius: '12px',
          padding: '12px 10px',
          fontWeight: 'bold',
          fontSize: '1rem',
        }}
      >
        {statusText}
      </div>

      <button
        onClick={() => onDelete(id)}
        style={{
          marginLeft: '16px',
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          padding: '8px 12px',
          cursor: 'pointer',
          fontWeight: 'bold',
        }}
      >
        ✖
      </button>
    </div>
  );
}

export default ExamCard;
