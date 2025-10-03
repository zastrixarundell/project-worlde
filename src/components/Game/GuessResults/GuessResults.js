import Guess from './Guess';
import { range } from '../../../utils';
import { NUM_OF_GUESSES_ALLOWED } from '../../../constants';
import { checkGuess } from "../../../game-helpers";

function GuessResults({ guesses, answer }) {
  return (
    <div className="guess-results">
      {guesses.map((label, index) => (
        <Guess key={`guess-${index}`} guess={label} results={checkGuess(label, answer)} />
      ))}
      {range(guesses.length, NUM_OF_GUESSES_ALLOWED, 1).map((_, index) => (
        <Guess key={`guess-${guesses.length + index}`} guess={''} />
      ))}
    </div>
  )
}

export default GuessResults