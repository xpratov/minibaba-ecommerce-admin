import React from 'react'
import "./profile.css"

const Profile = () => {
  return (
    <section className='profile'>
      <img className='profile__avatar' src="/images/profile-image.png" alt="avatar" />
      <div>
        <h5 className='profile__fullname'>Alijon Valiyev</h5>
        <p className='profile__status'>Premium account</p>
      </div>
    </section>
  )
}

export default Profile
