import './card.css'
import {useState} from 'react' //Note
import { useNavigate } from 'react-router'

export default function Card({image, title, description, meets, location, highlights, buttonText = 'Join Club'}){
  const [showDetails, setshowDetails] = useState(false)  // Note array to hold duction for state
  const navigate = useNavigate()

  // only cards that are given details get the Show / Hide details button
  const hasDetails = meets || location || highlights

    return(
      <div className="card">
        <img className='card_image'
         src={image}
         alt={title}/>

     <div className="card_content">
        <h3>{title}</h3>
         <p>{description}</p>

        {hasDetails && (
          <button className='card_details_toggle' onClick={() => setshowDetails(!showDetails)}>
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
        )}

        {showDetails && (
          <div className='card_details'>
            {meets && <p><strong>Meets:</strong> {meets}</p>}
            {location && <p><strong>Where:</strong> {location}</p>}
            {highlights && (
              <ul>
                {highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        )}

        <button id='card_button' onClick={() => navigate('/login')}>{buttonText}
        </button>
        </div>
      </div>
    )
}
