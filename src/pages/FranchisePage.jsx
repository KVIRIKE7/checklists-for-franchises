import { useState } from 'react'
import { useParams } from 'react-router-dom'
import MediaItem from '../components/ui/MediaItem'
import franchises from '../data/franchises.json'
import './FranchisePage.css'

function FranchisePage() {
  const { id } = useParams()
  const franchise = franchises.find(f => f.id === parseInt(id))
  const [activeTab, setActiveTab] = useState('release')
  const [search, setSearch] = useState('')
  const [checked, setChecked] = useState(() => {
  const saved = localStorage.getItem(`checked-${id}`)
        return saved ? JSON.parse(saved) : {}
    })

  // save checkboxes to localStorage
  const handleToggle = (itemId) => {
    const updated = { ...checked, [itemId]: !checked[itemId] }
    setChecked(updated)
    localStorage.setItem(`checked-${id}`, JSON.stringify(updated))
  }

  if (!franchise) return <div>Franchise not found</div>

  const sortedItems = [...(franchise.items || [])].sort((a, b) =>
    activeTab === 'release'
      ? a.releaseOrder - b.releaseOrder
      : a.chronologicalOrder - b.chronologicalOrder
  )

  const filteredItems = sortedItems.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="franchise-page">

      <div className="franchise-header">
        <img src={franchise.logo} alt={franchise.name} className="franchise-header-logo" />
        <h1 className="franchise-header-name">{franchise.name}</h1>
      </div>

      <input
        type="text"
        className="franchise-search"
        placeholder="Search for..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="franchise-tabs">
        <button
          className={`tab-btn ${activeTab === 'release' ? 'active' : ''}`}
          onClick={() => setActiveTab('release')}
        >
          Release order
        </button>
        <button
          className={`tab-btn ${activeTab === 'chronological' ? 'active' : ''}`}
          onClick={() => setActiveTab('chronological')}
        >
          Chronological order
        </button>
      </div>

      <div className="franchise-list">
        {activeTab === 'release' ? (
          filteredItems.map(item => (
            <MediaItem
              key={item.id}
              item={item}
              checked={!!checked[item.id]}
              onToggle={handleToggle}
            />
          ))
        ) : (
          filteredItems.map((item, index) => (
            <div key={item.id} className="timeline-row">
              <span className="timeline-year">
                {index === 0 || filteredItems[index - 1].year !== item.year ? item.year : ''}
              </span>
              <div className="timeline-dot-wrapper">
                <div className="timeline-line" />
                <div className="timeline-dot" />
              </div>
              <div className="timeline-item">
                <MediaItem
                  item={item}
                  checked={!!checked[item.id]}
                  onToggle={handleToggle}
                />
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  )
}

export default FranchisePage