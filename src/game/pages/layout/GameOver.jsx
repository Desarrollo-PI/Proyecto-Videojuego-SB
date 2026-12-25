const GameOver = ({ isOpenGameOver, handleExit }) => {
  if (!isOpenGameOver) {
    return null
  }

  return (
    <div className="gameover-container">
      <div className="gameover">
        <h1>HAS MUERTO!</h1>
        <div className="gameover-buttons">
          <button className="main" onClick={() => window.location.reload()}>
            Reintentar
          </button>
          <button onClick={handleExit}>Volver al menú</button>
        </div>
      </div>
    </div>
  )
}

export default GameOver
