
import Card from './card.jsx'
import webImage from '../assets/webdev.jpeg'
import DST from '../assets/dst.jpeg'
import programming from '../assets/programming.png'
import networking from '../assets/networking.png'
import './services.css'

export default function Services() {
    return (
        <section className='services'>
            <h2>View Our Services</h2>

            <div className='card_container'>
                <Card
                    image={webImage}
                    title={"Web Development"}
                    description={"Learn about the Web"}
                />

                <Card
                    image={DST}
                    title={"Data Structures"}
                    description={"Explore data structures"}
                />

                <Card
                    image={programming}
                    title={"Programming Concepts"}
                    description={"Dive into Programming"}
                />

                <Card
                    image={networking}
                    title={"Networking"}
                    description={"Learn about computer networks, network devices, protocols, and connectivity."}
                />
            </div>
        </section>
    )
}
