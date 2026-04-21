import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import './Navbar.css'
import navLogo from '../assets/logo.png'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Update scrolled state
      setIsScrolled(currentScrollY > 20)

      // Update visibility based on direction
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setIsVisible(false) // Scrolling down
      } else {
        setIsVisible(true) // Scrolling up
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // Force scrolled state on all pages except Home (where we want the transparent hero effect)
  const headerClass = `header ${isScrolled || !isHomePage ? 'header-scrolled' : ''} ${isVisible ? 'navbar-visible' : 'navbar-hidden'}`

  const navItems = [
    { label: 'Who we are', path: '/who-we-are' },
    { label: 'What we do', path: '/what-we-do' },
    { label: 'Technologies', path: '/technologies' },
    { label: 'Insights', path: '/insights' },
    { label: 'Career', path: '/careers' },
  ]

  return (
    <header className={headerClass}>
      <nav className="container nav">
        <Link to="/" className="logo-container">
          <img src={navLogo} alt="Auto Hub Logo" className="logo" />
        </Link>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.path}
                className={({ isActive }) => (isActive ? 'active-link' : '')}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="nav-cta-btn">
          CONTACT US
        </Link>
      </nav>
    </header>
  )
}

export default Navbar
