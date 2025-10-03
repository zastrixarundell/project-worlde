import { useState } from 'react';

function Input({ appendGuess }) {
  const [input, setInput] = useState('');

  return (
    <form className="guess-input-wrapper" onSubmit={(event) => {
      event.preventDefault();

      appendGuess(input);

      setInput('');
    }}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input type="text" id="guess-input" value={input} pattern="[A-Z]{5}" onChange={(event) => {
        setInput(event.target.value.toUpperCase());
      }} />
    </form>
  )
}

export default Input;