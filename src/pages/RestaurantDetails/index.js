import React, {useState, useEffect, useCallback} from 'react'
import {useParams, useHistory} from 'react-router-dom'
import {useAuth} from '../../context/AuthContext'
import {api} from '../../services/api'
import FoodCard from '../../components/FoodCard'
import Loader from '../../components/Loader'

import {
  FaStar,
  FaMapMarkerAlt,
  FaSearch,
  FaPlus,
  FaTimes,
} from 'react-icons/fa'

import './index.css'

const RestaurantDetails = () => {
  const {id} = useParams()

  const {user} = useAuth()

  const history = useHistory()

  const [restaurant, setRestaurant] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  // FILTERS
  const [search, setSearch] =
    useState('')

  const [categoryFilter, setCategoryFilter] =
    useState('All')

  // MODAL
  const [showModal, setShowModal] =
    useState(false)

  const [editingItem, setEditingItem] =
    useState(null)

  const [itemName, setItemName] =
    useState('')

  const [itemDesc, setItemDesc] =
    useState('')

  const [itemPrice, setItemPrice] =
    useState('')

  const [itemCategory, setItemCategory] =
    useState('veg')

  const [itemImg, setItemImg] =
    useState('')

  const [itemAvailable, setItemAvailable] =
    useState(true)

  const [modalError, setModalError] =
    useState('')

  const [modalLoading, setModalLoading] =
    useState(false)

  // FETCH RESTAURANT
  const fetchRestaurantDetails = useCallback(async () => {
    try {
      setLoading(true)
      const data = await api.getRestaurantById(id)
      setRestaurant(data)
    } catch (error) {
      console.log(error)
      history.push('/restaurants')
    } finally {
      setLoading(false)
    }
  }, [id, history])

  useEffect(() => {
    fetchRestaurantDetails()
  }, [fetchRestaurantDetails])

  // OWNER CHECK
  const isOwner =
    user?.role === 'owner' &&
    Number(restaurant?.owner_id) ===
      Number(user?.id)

  // FILTER MENU
  const menuItems = restaurant?.menu || []

  const filteredMenu = menuItems.filter(
    item => {
      const matchesSearch =
        item.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (item.description &&
          item.description
            .toLowerCase()
            .includes(search.toLowerCase()))

      const matchesCategory =
        categoryFilter === 'All' ||
        item.category === categoryFilter

      return (
        matchesSearch && matchesCategory
      )
    },
  )

  // OPEN ADD MODAL
  const handleOpenAddModal = () => {
    setEditingItem(null)

    setItemName('')
    setItemDesc('')
    setItemPrice('')
    setItemCategory('veg')
    setItemImg('')
    setItemAvailable(true)

    setModalError('')

    setShowModal(true)
  }

  // OPEN EDIT MODAL
  const handleOpenEditModal = item => {
    setEditingItem(item)

    setItemName(item.name)

    setItemDesc(item.description || '')

    setItemPrice(item.price.toString())

    setItemCategory(item.category)

    setItemImg(item.image_url || '')

    setItemAvailable(
      item.is_available === 1,
    )

    setModalError('')

    setShowModal(true)
  }

  // DELETE ITEM
  const handleDeleteItem = async itemId => {
    const confirmDelete =
      window.confirm(
        'Delete this menu item?',
      )

    if (!confirmDelete) return

    try {
      await api.deleteMenuItem(itemId)

      fetchRestaurantDetails()
    } catch (error) {
      alert(
        error.message ||
          'Delete failed',
      )
    }
  }

  // SAVE ITEM
  const handleSaveMenuItem =
    async e => {
      e.preventDefault()

      setModalError('')

      const parsedPrice =
        parseFloat(itemPrice)

      if (
        !itemName ||
        isNaN(parsedPrice) ||
        parsedPrice <= 0
      ) {
        setModalError(
          'Enter valid item details',
        )

        return
      }

      try {
        setModalLoading(true)

        const payload = {
          restaurant_id: Number(id),

          name: itemName,

          description: itemDesc,

          price: parsedPrice,

          category: itemCategory,

          image_url: itemImg,

          is_available: itemAvailable
            ? 1
            : 0,
        }

        if (editingItem) {
          await api.updateMenuItem(
            editingItem.id,
            payload,
          )
        } else {
          await api.createMenuItem(
            payload,
          )
        }

        setShowModal(false)

        fetchRestaurantDetails()
      } catch (error) {
        console.log(error)

        setModalError(
          error.message ||
            'Failed to save item',
        )
      } finally {
        setModalLoading(false)
      }
    }

  if (loading) {
    return <Loader />
  }

  if (!restaurant) {
    return (
      <div>
        Restaurant not found
      </div>
    )
  }

  return (
    <div>
      {/* HEADER */}
      <div className="rest-detail-header">
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          className="rest-detail-img"
        />

        <div className="rest-detail-info">
          <div className="rest-detail-meta">
            <span className="rest-detail-cuisine">
              {restaurant.cuisine_type}
            </span>

            <div className="rest-detail-rating">
              <FaStar />

              <span>
                {restaurant.rating}
              </span>
            </div>
          </div>

          <h1 className="rest-detail-name">
            {restaurant.name}
          </h1>

          <p className="rest-detail-address">
            <FaMapMarkerAlt />

            {restaurant.address}
          </p>
        </div>
      </div>

      {/* MENU HEADER */}
      <div className="menu-section-header">
        <h2 className="menu-title">
          Explore Menu
        </h2>

        {isOwner && (
          <button
            className="btn btn-primary"
            onClick={
              handleOpenAddModal
            }
          >
            <FaPlus />

            Add Menu Item
          </button>
        )}
      </div>

      {/* FILTERS */}
      <div className="menu-filters-row">
        <div className="search-box-container">
          <FaSearch />

          <input
            type="text"
            placeholder="Search menu..."
            value={search}
            onChange={e =>
              setSearch(
                e.target.value,
              )
            }
          />
        </div>

        <div className="cuisine-filters">
          <button
            className={`cuisine-badge ${
              categoryFilter === 'All'
                ? 'active'
                : ''
            }`}
            onClick={() =>
              setCategoryFilter('All')
            }
          >
            All
          </button>

          <button
            className={`cuisine-badge ${
              categoryFilter === 'veg'
                ? 'active'
                : ''
            }`}
            onClick={() =>
              setCategoryFilter('veg')
            }
          >
            Veg
          </button>

          <button
            className={`cuisine-badge ${
              categoryFilter ===
              'non-veg'
                ? 'active'
                : ''
            }`}
            onClick={() =>
              setCategoryFilter(
                'non-veg',
              )
            }
          >
            Non Veg
          </button>
        </div>
      </div>

      {/* MENU */}
      {filteredMenu.length === 0 ? (
        <div className="empty-state">
          <h2 className="empty-state-title">
            No Menu Items
          </h2>

          <p className="empty-state-desc">
            No items available
          </p>
        </div>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map(item => (
            <FoodCard
              key={item.id}
              item={item}
              restaurantId={Number(id)}
              userRole={user?.role}
              onEdit={
                handleOpenEditModal
              }
              onDelete={
                handleDeleteItem
              }
            />
          ))}
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>
                {editingItem
                  ? 'Edit Menu Item'
                  : 'Add Menu Item'}
              </h2>

              <button
                className="modal-close-btn"
                onClick={() =>
                  setShowModal(false)
                }
              >
                <FaTimes />
              </button>
            </div>

            {modalError && (
              <div className="error-alert">
                {modalError}
              </div>
            )}

            <form
              onSubmit={
                handleSaveMenuItem
              }
              className="menu-form"
            >
              <div className="form-group">
                <label>
                  Item Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter item name"
                  value={itemName}
                  onChange={e =>
                    setItemName(
                      e.target.value,
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Description
                </label>

                <textarea
                  className="form-control"
                  placeholder="Enter description"
                  value={itemDesc}
                  onChange={e =>
                    setItemDesc(
                      e.target.value,
                    )
                  }
                  rows="4"
                />
              </div>

              <div className="two-column-grid">
                <div className="form-group">
                  <label>
                    Price
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter price"
                    value={itemPrice}
                    onChange={e =>
                      setItemPrice(
                        e.target.value,
                      )
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    Category
                  </label>

                  <select
                    className="form-control"
                    value={
                      itemCategory
                    }
                    onChange={e =>
                      setItemCategory(
                        e.target.value,
                      )
                    }
                  >
                    <option value="veg">
                      Veg
                    </option>

                    <option value="non-veg">
                      Non Veg
                    </option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>
                  Image URL
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Paste image URL"
                  value={itemImg}
                  onChange={e =>
                    setItemImg(
                      e.target.value,
                    )
                  }
                />
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="available"
                  checked={
                    itemAvailable
                  }
                  onChange={e =>
                    setItemAvailable(
                      e.target.checked,
                    )
                  }
                />

                <label htmlFor="available">
                  Available
                </label>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {modalLoading
                    ? 'Saving...'
                    : editingItem
                    ? 'Update Item'
                    : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default RestaurantDetails