import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Container from '../components/layout/Container'

const Privacy = () => (
  <>
    <Navbar />
    <main className="simple-page"><Container><h1>Privacy Policy</h1><p>This frontend does not send or store sensitive workload or lead data unless a backend API is configured. Public reports are designed to expose only explicitly public fields.</p></Container></main>
    <Footer />
  </>
)
export default Privacy
