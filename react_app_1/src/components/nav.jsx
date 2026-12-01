import logo from '../assets/usiu_logo.jpeg'
import './nav.css'
import {Link} from 'react-router'

export default function Nav(){
    return(
        <nav className='navbar'>
             <img src={logo} alt="logo" className='logo'/>

             <ul className='topMenu'>
                 <Link  to='/' className="links"> Home </Link>
                 <Link to='/services' className="links"> Services </Link>
                 <Link to='/signup' className="links"> Sign Up </Link>
                 <Link to='/login' className="links">Login</Link>
             </ul>
        </nav>
    )
}