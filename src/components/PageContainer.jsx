function PageContainer({
  children,
  maxWidth = "1200px",
  className = ""
}) {
  return (
    <main
      className={`page-container ${className}`}
      style={{ maxWidth }}
    >
      {children}
    </main>
  )
}

export default PageContainer