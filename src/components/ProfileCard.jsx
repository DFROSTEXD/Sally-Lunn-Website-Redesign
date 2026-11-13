import './ProfileCard.css'
import { useState } from 'react'

function ProfileCard({ image, name, bio, extendedBio, imagePosition }) {
    
    const [isExpanded, setIsExpanded] = useState(false)
  return (
    <article className={`profile-card ${imagePosition}`}>

      <img
        src={image}
        alt={`Portrait of ${name}`}
      />

      <div className="profile-details">
        <h2>{name}</h2>

        <p>{bio}</p>

        <button type="button" onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? 'Show Less' : 'Read More'}
        </button>
        {isExpanded && <p>{extendedBio}</p>}
      </div>

    </article>
  )
}

export default ProfileCard