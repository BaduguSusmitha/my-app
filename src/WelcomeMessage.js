import React from 'react';

function WelcomeMessage({ name }) {
  const time = new Date().toLocaleTimeString();
  
  return (
    <div className="greeting-container">
      <h1>Hello, {name}!</h1>
      <p>The current time is: {time}</p>
      <input type="text" /> 
    </div>
  );
}

export default WelcomeMessage;