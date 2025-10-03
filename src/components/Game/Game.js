import React from 'react';

import { useState } from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';

import Input from './Input';
import GuessResults from './GuessResults';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = useState([]);

  function appendGuess(guess) {
    if(guesses.length >= NUM_OF_GUESSES_ALLOWED) {
      window.alert("No more guesses!");
      return;
    }

    setGuesses(guesses.concat(guess));
  }

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <Input appendGuess={appendGuess} />
    </>
  );
}

export default Game;
