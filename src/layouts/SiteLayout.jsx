import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

function SiteLayout({ children }) {
  return (
    <>
      <Header />

      <main>
        {children}
      </main>
      <Footer />
    </>
  )
}

export default SiteLayout