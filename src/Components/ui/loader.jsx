const Loader = () => {
  return (
    <div className="loading-indicator" role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <span>Generating your recipe...</span>
    </div>
  )
}

export default Loader
