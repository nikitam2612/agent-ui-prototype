import React, { useState } from 'react';

// This is your "Database"
const mockDatabase = {
  "john": { name: "John Doe", email: "john@example.com" },
  "alice": { name: "Alice Smith", email: "alice@test.com" }
};

function App() {
  const [messages, setMessages] = useState([{ sender: 'agent', text: 'Hello! Please enter a name to look up:' }]);
  const [userInput, setUserInput] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSend = () => {
    const query = userInput.toLowerCase();
    const newMessages = [...messages, { sender: 'user', text: userInput }];
    setMessages(newMessages);

    // Simulate "thinking" time of 500ms
    setTimeout(() => {
      if (mockDatabase[query]) {
        setFormData(mockDatabase[query]);
        setMessages(prev => [...prev, { sender: 'agent', text: `I found ${mockDatabase[query].name}!` }]);
      } else {
        setMessages(prev => [...prev, { sender: 'agent', text: `I'm sorry, I couldn't find ${userInput}. Can you try "Alice" or "John"?` }]);
        setFormData({ name: '', email: '' });
      }
    }, 500);

    setUserInput('');
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      {/* Chat Panel */}
      <div style={{ width: '50%', borderRight: '2px solid #eee', padding: '20px' }}>
        <h2>Agent Chat</h2>
        {messages.map((m, i) => <p key={i}><strong>{m.sender}:</strong> {m.text}</p>)}
        <input value={userInput} onChange={(e) => setUserInput(e.target.value)} />
        <button onClick={handleSend}>Send</button>
      </div>

      {/* Form Panel */}
      <div style={{ width: '50%', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <h2>Customer Details</h2>
        <p><strong>Name:</strong> {formData.name || '---'}</p>
        <p><strong>Email:</strong> {formData.email || '---'}</p>
      </div>
    </div>
  );
}

export default App;