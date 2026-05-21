import './MediaItem.css'

function MediaItem({ item, checked, onToggle }) {
  return (
    <div className="media-item">
      <img src={item.thumbnail} alt={item.title} className="media-thumbnail" />
      <div className="media-info">
        <span className="media-title">{item.title}</span>
        <span className="media-subtitle">{item.subtitle}</span>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(item.id)}
        className="media-checkbox"
      />
    </div>
  )
}

export default MediaItem