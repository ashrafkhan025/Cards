 
 import React from 'react'
 import love_babbar from '../assets/love_babbar.jpeg'

import "./Usercard.css"

const Usercard = (props) => {
  return (
    <div className='user-container' style={props.style}>
        <p id='user-name'>{props.name}</p>
         <img id='user-image' src={props.image} alt={props.name} ></img>
         <p id='user-description'>{props.desc}</p>
    </div>
  )
}

export default Usercard
