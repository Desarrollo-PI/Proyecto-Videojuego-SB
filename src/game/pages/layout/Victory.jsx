const Victory = ({ isOpenVictory, handleNext, handleExit }) => {
  if (!isOpenVictory) {
    return null
  }

  return (
    <div className="victory-container">
      <div className="victory">
        <h1>HAS COMPLETADO EL NIVEL!</h1>
        <div className="victory-buttons">
          {handleNext && (
            <button className="main" onClick={handleNext}>
              Siguiente nivel
            </button>
          )}
          <button onClick={handleExit}>Volver al menú</button>
        </div>
      </div>
    </div>
  )
}

export default Victory
