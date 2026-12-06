
import Card from './card.jsx'
import webImage from '../assets/webdev.jpeg'
import DST from '../assets/dst.jpeg'
import programming from '../assets/programming.png'
import networking from '../assets/networking.png'
import Developer from '../assets/Developer.jpeg'
import Model from '../assets/Model.jpeg'
import Science from '../assets/Science.jpeg'
import Basketball from '../assets/Basketball.jpeg'
import Drama from '../assets/Drama.jpeg'
import './services.css'

export default function Services() {
    return (
        <main className='services'>

            {/* ---------- HEADER ---------- */}
            <section className='services_hero'>
                <div className='services_container'>
                    <p className='services_label'>Clubs &amp; services</p>
                    <h1>Explore all clubs at USIU-A</h1>
                    <p className='services_intro'>
                        Every club below is open to USIU-Africa students. Tap <strong>Show details</strong> on
                        any card to see when it meets, where, and what you will do, then join in one click.
                    </p>

                    <ul className='services_stats'>
                        <li><strong>5</strong> active clubs</li>
                        <li><strong>4</strong> skill workshops</li>
                        <li><strong>Free</strong> for all students</li>
                    </ul>
                </div>
            </section>

            {/* ---------- CLUBS ---------- */}
            <section className='services_section'>
                <div className='services_container'>
                    <h2>Student clubs</h2>
                    <p className='services_subtitle'>Find a community that shares your interests.</p>

                    <div className='card_container'>
                        <Card
                            image={Developer}
                            title={"Google Developer Student Club"}
                            description={"Build real products with peers through workshops, study jams and hackathons."}
                            meets={"Every Wednesday, 4:00 PM – 6:00 PM"}
                            location={"Computer Lab 2"}
                            highlights={["Hands-on web, mobile and cloud workshops", "Semester hackathon with prizes", "Open to all skill levels, no experience needed"]}
                        />

                        <Card
                            image={Model}
                            title={"Model United Nations"}
                            description={"Debate global issues, draft resolutions and represent countries at conferences."}
                            meets={"Every Tuesday, 5:00 PM – 7:00 PM"}
                            location={"Auditorium Seminar Room"}
                            highlights={["Public speaking and negotiation practice", "Mock sessions before every conference", "Travel to regional MUN conferences"]}
                        />

                        <Card
                            image={Science}
                            title={"Business Club"}
                            description={"Turn business ideas into social impact projects that serve local communities."}
                            meets={"Every Thursday, 4:30 PM – 6:00 PM"}
                            location={"School of Business, Room 105"}
                            highlights={["Pitch nights with guest entrepreneurs", "Community impact projects each semester", "Business plan and case competitions"]}
                        />

                        <Card
                            image={Basketball}
                            title={"Basketball Club"}
                            description={"Train, scrimmage and compete in campus and inter-university tournaments."}
                            meets={"Monday and Friday, 5:00 PM – 7:00 PM"}
                            location={"Main Sports Court"}
                            highlights={["Coached training sessions", "Men's and women's teams", "Inter-university league matches"]}
                        />

                        <Card
                            image={Drama}
                            title={"Drama Club"}
                            description={"Act, direct and design sets for stage productions put on every semester."}
                            meets={"Every Saturday, 10:00 AM – 1:00 PM"}
                            location={"Performing Arts Studio"}
                            highlights={["Two full stage productions a year", "Roles on stage and behind the scenes", "Acting and script-writing workshops"]}
                        />
                    </div>
                </div>
            </section>

            {/* ---------- WORKSHOPS ---------- */}
            <section className='services_section services_section_alt'>
                <div className='services_container'>
                    <h2>Skill workshops</h2>
                    <p className='services_subtitle'>Short courses run by club members to help you learn something new.</p>

                    <div className='card_container card_container_four'>
                        <Card
                            image={webImage}
                            title={"Web Development"}
                            description={"Learn to build and publish websites with HTML, CSS, JavaScript and React."}
                            meets={"4 weekly sessions"}
                            location={"Computer Lab 1"}
                            highlights={["Beginner friendly", "Build and deploy your own site", "Run by GDSC mentors"]}
                            buttonText={"Register"}
                        />

                        <Card
                            image={DST}
                            title={"Data Structures"}
                            description={"Explore arrays, lists, trees and graphs and when to use each one."}
                            meets={"6 weekly sessions"}
                            location={"Computer Lab 2"}
                            highlights={["Intermediate level", "Weekly practice problems", "Great for interview prep"]}
                            buttonText={"Register"}
                        />

                        <Card
                            image={programming}
                            title={"Programming Concepts"}
                            description={"Dive into variables, loops, functions and objects with hands-on exercises."}
                            meets={"4 weekly sessions"}
                            location={"Computer Lab 1"}
                            highlights={["No experience needed", "Taught in Python", "Small group mentoring"]}
                            buttonText={"Register"}
                        />

                        <Card
                            image={networking}
                            title={"Networking"}
                            description={"Learn about computer networks, network devices, protocols, and connectivity."}
                            meets={"5 weekly sessions"}
                            location={"Networking Lab"}
                            highlights={["Set up a real network", "Covers TCP/IP and routing", "Hands-on with lab equipment"]}
                            buttonText={"Register"}
                        />
                    </div>
                </div>
            </section>
        </main>
    )
}
