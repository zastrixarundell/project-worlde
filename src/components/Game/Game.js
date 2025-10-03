import React from 'react';

import { useState } from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';

import Input from './Input';
import GuessResults from './GuessResults';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';
import Footer from './Footer';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = useState([]);
  const [result, setResult] = useState();

  function appendGuess(guess) {
    setGuesses(guesses.concat(guess));

    if((guesses.length + 1) >= NUM_OF_GUESSES_ALLOWED) {
      setResult(false);
    }
    if(guess === answer)
      setResult(true);
  }

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <Input appendGuess={appendGuess} />
      {result === true && <Footer status="happy" guessCount={guesses.length} />}
      {result === false && <Footer status="sad" answer={answer} />}
    </>
  );
}

export default Game;
