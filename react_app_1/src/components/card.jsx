import './card.css'
import {useState} from 'react' //Note

export default function Card({image, title, description}){
  const [showDetails, setshowDetails] = useState(false)  // Note array to hold duction for state

    return(
      <div className="card">
        <img className='card_image'
         src={image}
         alt={title}/>

     <div className="card_content">
        <h3>{title}</h3>
        {showDetails && <p>{description}</p>}
        <button id='card_button' onClick={()=>{ setshowDetails(!showDetails)}}> 
          { showDetails ? "Show Less" : "Show More"}
        </button>
        </div>         
      </div>
    )
}