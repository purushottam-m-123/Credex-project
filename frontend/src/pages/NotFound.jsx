import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Container from '../components/layout/Container'
import Button from '../components/common/Button'

const NotFound = () => (
  <>
    <Navbar />
    <main className="simple-page"><Container className="not-found"><span>404</span><h1>Page not found</h1><p>The page you requested does not exist.</p><Link to="/"><Button>Return Home</Button></Link></Container></main>
    <Footer />
  </>
)
export default NotFound
