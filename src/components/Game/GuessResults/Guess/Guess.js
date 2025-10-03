function Guess({ guess, results }) {
  return (
    <p className="guess">
      {
        guess === '' ?
          <>
            {Array.from({ length: 5 }).map((_, index) => (
              <span className="cell" key={index} />
            ))}
          </> :
          <>
            {guess.split('').map((character, index) => (
              <span className={`cell ${results[index].status}`} key={index}>
                {character}
              </span>
            ))}
          </>
      }
    </p>
  )
}

export default Guess;