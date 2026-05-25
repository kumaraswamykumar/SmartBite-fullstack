import React from 'react'
import { useHistory } from 'react-router-dom'
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa'
import './index.css'

const RestaurantCard = ({ restaurant }) => {
  const history = useHistory()
  const { id, name, cuisine_type, rating, image_url, address } = restaurant

  const handleClick = () => {
    history.push(`/restaurants/${id}`)
  }

  return (
    <div className="restaurant-card glass-panel" onClick={handleClick}>
      <img src={image_url} alt={name} className="restaurant-card-img" />
      <div className="restaurant-card-info">
        <div className="restaurant-card-header">
          <h3 className="restaurant-card-name">{name}</h3>
          <div className="restaurant-card-rating">
            <FaStar size={12} />
            <span>{rating ? rating.toFixed(1) : '4.0'}</span>
          </div>
        </div>
        <p className="restaurant-card-cuisine">{cuisine_type}</p>
        <div className="restaurant-card-footer">
          <FaMapMarkerAlt />
          <span>{address}</span>
        </div>
      </div>
    </div>
  )
}

export default RestaurantCard
