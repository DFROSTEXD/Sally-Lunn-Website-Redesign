import PageContainer from '../components/PageContainer.jsx'
import ImageGallery from '../components/ImageGallery.jsx'
import BusinessHours from '../components/BusinessHours.jsx'
import BusinessIntroduction from '../components/BusinessIntroduction.jsx'
import ClosingTime from '../components/ClosingTime.jsx'

import homeImages from '../data/homeImages.js'
import businessHours from '../data/businessHours.js'
import SocialLinks from '../components/SocialLinks.jsx'

function Home() {
  return (
    <PageContainer maxWidth="900px" className="menu-layout">

      <ImageGallery images={homeImages} />

      <BusinessIntroduction />

      <BusinessHours hours={businessHours} />

      <ClosingTime />

      <SocialLinks />

    </PageContainer>
  )
}

export default Home