import './feature_cards.css'

// Reusable card used in two places on the home page:
//  - "What you can do"  -> pass an `icon` (and an optional colour `theme`)
//  - "How it works"     -> pass a `step` number instead of an icon
export default function Feature({icon, step, theme = 'blue', title, description}){
    return(
      <div className={step ? 'feature feature_step' : 'feature'}>
        {step ? (
          <span className="feature_number">{step}</span>
        ) : (
          <div className={`feature_icon ${theme}`}>
            <img src={icon} alt="" />
          </div>
        )}

        <div className="feature_content">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    )
}
