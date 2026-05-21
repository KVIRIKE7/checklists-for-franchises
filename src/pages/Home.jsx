import { useNavigate } from 'react-router-dom'
import FranchiseCard from '../components/ui/FranchiseCard'
import franchises from '../data/franchises.json'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      {franchises.map(franchise => (
        <div key={franchise.id} onClick={() => navigate(`/franchise/${franchise.id}`)}>
          <FranchiseCard franchise={franchise} />
        </div>
      ))}
    </div>
  )
}

export default Home