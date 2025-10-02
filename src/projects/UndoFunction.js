import React, { useState } from 'react';

const MessageList = () => {
  const initialMessages = [
    { id: 1, text: 'Hello Ramachandra!' },
    { id: 2, text: 'System design is fun.' },
    { id: 3, text: 'Let’s talk about gRPC next.' }
  ];

  const [messages, setMessages] = useState(initialMessages);
  const [pendingDelete, setPendingDelete] = useState(null);

  const handleDeleteMessage = (msg) => {
    setMessages(prev => prev.filter(m => m.id !== msg.id));

    const timeout = setTimeout(() => {
      setPendingDelete(null); // Finalize deletion
      // Optionally trigger backend deletion here 
    }, 5000); // 5 seconds to undo

    setPendingDelete({ ...msg, timeout });
  };

  const handleUndoDelete = () => {
    if (pendingDelete) {
      clearTimeout(pendingDelete.timeout);
      setMessages(prev => [...prev, pendingDelete]);
      setPendingDelete(null);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>📨 Messages</h2>
      {messages.length === 0 && <p>No messages left.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {messages.map(msg => (
          <li key={msg.id} style={{ marginBottom: '10px' }}>
            <span>{msg.text}</span>
            <button
              onClick={() => handleDeleteMessage(msg)}
              style={{ marginLeft: '10px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {pendingDelete && (
        <div
          style={{
            marginTop: '20px',
            padding: '10px',
            backgroundColor: '#ffeeba',
            border: '1px solid #f5c6cb',
            borderRadius: '5px'
          }}
        >
          <span>Message deleted. </span>
          <button onClick={handleUndoDelete}>Undo</button>
        </div>
      )}
    </div>
  );
};

export default MessageList;