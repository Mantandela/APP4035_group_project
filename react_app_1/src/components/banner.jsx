import './banner.css'
import Card from './card.jsx'
import {Link} from 'react-router'
import Feature from './feature_cards.jsx'
import Basketball from '../assets/Basketball.jpeg'
import Developer from '../assets/Developer.jpeg'
import Drama from '../assets/Drama.jpeg'
import Model from '../assets/Model.jpeg'
import Science from '../assets/Science.jpeg'
import DST from '../assets/dst.jpeg'

import Person from '../assets/icons/users.svg'

import Calendar from '../assets/icons/calendar-check.svg'

import Location from '../assets/icons/shield-check.svg'

import Ticks from '../assets/icons/clipboard-check.svg'






export default function Banner(){
return(
    <main>
        {/* ---------- HERO ---------- */}
        <section className="banner">
            <div className="banner_container">
                <div className="banner_text">
                <h1>Find your people at <span className="highlight">USIU-Africa.</span></h1>
                <p>Browse student clubs, book a spot at campus activities and enroll in the communities that fit you all from one place.</p>

                  <div className="banner_buttons">
                     <a href="#clubs" className="explore_clubs">Explore clubs &rarr;</a>
                    <Link to="/signup" className="signup_button">Create an account</Link>
                  </div>

                <ul className="banner_checks">
                    <li>One account for every club</li>
                    <li>Sign in with your student email</li>
                </ul>
                </div> 
                
            </div>
        </section>

        {/* ---------- WHAT YOU CAN DO ---------- */}
        <section className="features">
            <div className='features_container'> 
            <p className="features_label">What You can do</p>
            <h2 className="features_title">Everything student life needs, in one booking hub</h2>
            
            <div className='features_card'>
              <Feature
              icon={Person}
              theme={"blue"}
              title={"Join clubs"}
              description={"Browse every registered club, see what they do and enroll through one simple form."}
              />

              <Feature
              icon={Calendar}
              theme={"yellow"}
              title={"Book activities"}
              description={"Reserve your spot at workshops, matches, rehearsals, talks and club fairs."}
              />

              <Feature
              icon={Location}
              theme={"purple"}
              title={"Reserve spaces"}
              description={"Club leaders request rooms, courts and halls for meetings and events."}
              />

              <Feature
              icon={Ticks}
              theme={"green"}
              title={"Track memberships"}
              description={"See your clubs, upcoming bookings and enrollment status on one dashboard."}
              />

            </div>

           </div>
        </section>

        {/* ---------- CLUBS ---------- */}
        <section className="clubs" id="clubs">
            <div className="clubs_container">
                <p className="clubs_label">Clubs</p>
                <h2 className="clubs_title">Explore clubs at USIU-A</h2>
                <p className="clubs_subtitle">From code to theatre to the court, find the community where you belong.</p>

                <div className="clubs_grid">
                    <Card 
                     image={Developer}
                     title={"Google Developer Student Club"}
                     description={"Build real products with peers through workshops, study jams and hackathons."}
                     />
                    
                    <Card 
                     image={Model}
                     title={"Model United Nations"}
                     description={"Debate global issues, draft resolutions and represent countries at conferences."}
                    />
                    <Card 
                     image={Science}
                     title={"Business Club"}
                     description={"Turn business ideas into social impact projects that serve local communities."}
                    />


                    <Card 
                     image={Basketball}
                     title={"Basketball Club"}
                     description={"Train, scrimmage and compete in campus and inter-university tournaments."}
                    />

                </div>

                <Link to="/services" className="clubs_more">Explore all clubs →</Link>
            </div>
        </section>

        {/* ---------- HOW IT WORKS ---------- */}
        <section className="steps" id="how-it-works">
            <div className="steps_container">
                <p className="steps_label">How it works</p>
                <h2 className="steps_title">Join a club in three steps</h2>

                <div className="steps_grid">
                    <Feature
                    step={1}
                    title={"Create your account"}
                    description={"Sign up with your USIU-Africa student email. It only takes a minute."}
                    />

                    <Feature
                    step={2}
                    title={"Pick a club"}
                    description={"Browse the clubs, read what each one does and choose the ones that fit you."}
                    />

                    <Feature
                    step={3}
                    title={"Send your enrollment"}
                    description={"Fill in one short form and track your enrollment status from your dashboard."}
                    />
                </div>
            </div>
        </section>

        {/* ---------- CALL TO ACTION ---------- */}
        <section className="cta">
            <div className="cta_box">
                <div>
                    <h2>Ready to find your club?</h2>
                    <p>Create your account and send your first enrollment in a few minutes.</p>
                </div>
                <div className="cta_buttons">
                    <Link to="/signup" className="explore_clubs">Sign up</Link>
                    <Link to="/login" className="signup_button">Log in</Link>
                </div>
            </div>
        </section>
    </main>
)
}
