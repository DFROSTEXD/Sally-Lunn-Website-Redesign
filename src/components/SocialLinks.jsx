import {
  FaInstagram,
  FaFacebook,
  FaPinterestP
} from 'react-icons/fa'

import './SocialLinks.css'

function SocialLinks() {
  return (
    <section className="social-links">

      <a href="#" aria-label="Instagram">
        <FaInstagram size={28} />
      </a>

      <a href="#" aria-label="Facebook">
        <FaFacebook size={28} />
      </a>

      <a href="#" aria-label="Pinterest">
        <FaPinterestP size={28} />
      </a>

    </section>
  )
}

export default SocialLinks