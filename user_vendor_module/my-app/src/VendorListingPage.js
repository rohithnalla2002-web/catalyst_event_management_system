import React, { useState, useEffect } from 'react';
import { 
  FaMapMarkerAlt, 
  FaStar, 
  FaHeart, 
  FaFilter, 
  FaSearch,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaUsers,
  FaRupeeSign,
  FaChevronDown,
  FaChevronUp,
  FaTimes,
  FaCheck,
  FaList,
  FaTh,
  FaSortAmountDown,
  FaSortAmountUp
} from 'react-icons/fa';
import './vendor-list.css';
import { vendorCategories, cities, priceRanges, ratings } from './vendorData';

const VendorListingPage = ({ onNavigate, initialFilters = {} }) => {
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentCategory, setCurrentCategory] = useState('photographers');
  const [filters, setFilters] = useState({
    city: '',
    priceRange: '',
    rating: '',
    ...initialFilters
  });

  // Initialize vendors based on category and fetch vendor-added services
  useEffect(() => {
    const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';
    const category = initialFilters.category || 'photographers';
    setCurrentCategory(category);
    const categoryData = vendorCategories[category];
    const baseVendors = categoryData ? categoryData.vendors : [];
    setVendors(baseVendors);
    setFilteredVendors(baseVendors);

    // Fetch vendor-added services for this category and merge
    fetch(`${API_BASE}/vendor-services?type=${encodeURIComponent(category)}`)
      .then(r => r.json())
      .then(d => {
        const extra = (d.services || []).map((s, idx) => ({
          _id: s._id,
          id: 10000 + idx,
          name: s.name,
          location: s.location || s.city || '',
          rating: s.rating ?? 4.5,
          reviews: s.reviews ?? 0,
          price: s.price || undefined,
          priceUnit: s.price ? 'per day' : undefined,
          services: s.services || undefined,
          isHandpicked: false,
          image: s.image || 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
          city: s.city || '',
          isFavorite: false,
          phone: '',
          email: '',
          // Venue-specific optional fields (they'll simply be ignored in UI if undefined)
          vegPrice: s.vegPrice || undefined,
          nonVegPrice: s.nonVegPrice || undefined,
          capacity: s.capacity || undefined,
          rooms: s.rooms || undefined,
          features: s.features || [],
        }));
        const combined = [...baseVendors, ...extra];
        setVendors(combined);
        setFilteredVendors(combined);
      })
      .catch(() => {
        // keep base vendors on error
      });
  }, [initialFilters]);

  // Apply filters
  useEffect(() => {
    let filtered = [...vendors];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(vendor => 
        vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // City filter
    if (filters.city) {
      filtered = filtered.filter(vendor => vendor.city === filters.city);
    }

    // Rating filter
    if (filters.rating) {
      filtered = filtered.filter(vendor => vendor.rating >= parseFloat(filters.rating));
    }

    // Price range filter
    if (filters.priceRange) {
      const priceRange = priceRanges.find(range => range.label === filters.priceRange);
      if (priceRange) {
        filtered = filtered.filter(vendor => {
          const price = parseInt(vendor.price?.replace(/[₹,]/g, '') || vendor.vegPrice?.replace(/[₹,]/g, '') || '0');
          return price >= priceRange.min && price <= priceRange.max;
        });
      }
    }

    setFilteredVendors(filtered);
  }, [vendors, searchQuery, filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      city: '',
      priceRange: '',
      rating: ''
    });
    setSearchQuery('');
  };

  const toggleFavorite = (vendorId) => {
    setVendors(prev => prev.map(vendor => 
      vendor.id === vendorId 
        ? { ...vendor, isFavorite: !vendor.isFavorite }
        : vendor
    ));
    setFilteredVendors(prev => prev.map(vendor => 
      vendor.id === vendorId 
        ? { ...vendor, isFavorite: !vendor.isFavorite }
        : vendor
    ));
  };

  const handleSort = (sortType) => {
    setSortBy(sortType);
    let sorted = [...filteredVendors];
    
    switch (sortType) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        sorted.sort((a, b) => {
          const aPrice = parseInt(a.price?.replace(/[₹,]/g, '') || a.vegPrice?.replace(/[₹,]/g, '') || '0');
          const bPrice = parseInt(b.price?.replace(/[₹,]/g, '') || b.vegPrice?.replace(/[₹,]/g, '') || '0');
          return aPrice - bPrice;
        });
        break;
      case 'price-high':
        sorted.sort((a, b) => {
          const aPrice = parseInt(a.price?.replace(/[₹,]/g, '') || a.vegPrice?.replace(/[₹,]/g, '') || '0');
          const bPrice = parseInt(b.price?.replace(/[₹,]/g, '') || b.vegPrice?.replace(/[₹,]/g, '') || '0');
          return bPrice - aPrice;
        });
        break;
      case 'reviews':
        sorted.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }
    
    setFilteredVendors(sorted);
  };

  const currentCategoryData = vendorCategories[currentCategory];

  return (
    <div className="vl-page">
      {/* Header Section */}
      <div className="vl-header">
        <div className="vl-container">
          <div className="vl-breadcrumb">
            <span>Home</span> / <span>Vendors</span> / <span>{currentCategoryData?.title || 'All'}</span>
          </div>
          <h1>{currentCategoryData?.title || 'Wedding Vendors'}</h1>
          <p className="vl-results">Showing {filteredVendors.length} results as per your search criteria</p>
        </div>
      </div>

      <div className="vl-container vl-layout">
        {/* Filters Sidebar */}
        <div className={`vl-filters ${showFilters ? 'is-open' : ''}`}>
          <div className="vl-filters__header">
            <h3>Filters</h3>
            <button className="vl-filters__close" onClick={() => setShowFilters(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="vl-filter">
            <h4>City</h4>
            <div className="vl-filter__options">
              {cities.map(city => (
                <label key={city}>
                  <input 
                    type="radio" 
                    name="city" 
                    value={city}
                    checked={filters.city === city}
                    onChange={(e) => handleFilterChange('city', e.target.value)}
                  />
                  <span>{city}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="vl-filter">
            <h4>Price Range</h4>
            <div className="vl-filter__options">
              {priceRanges.map(range => (
                <label key={range.label}>
                  <input 
                    type="radio" 
                    name="priceRange" 
                    value={range.label}
                    checked={filters.priceRange === range.label}
                    onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="vl-filter">
            <h4>Rating</h4>
            <div className="vl-filter__options">
              {ratings.map(rating => (
                <label key={rating.value}>
                  <input 
                    type="radio" 
                    name="rating" 
                    value={rating.value}
                    checked={filters.rating === rating.value.toString()}
                    onChange={(e) => handleFilterChange('rating', e.target.value)}
                  />
                  <span>{rating.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="vl-filter__actions">
            <button className="vl-btn-clear" onClick={clearFilters}>
              Clear All
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="vl-content">
          {/* Search Bar */}
          <div className="vl-search">
            <div className="vl-search__bar">
              <FaSearch className="vl-search__icon" />
              <input
                type="text"
                placeholder={`Search ${currentCategoryData?.title?.toLowerCase() || 'vendors'}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          {/* Sort and Filter Bar */}
          <div className="vl-toolbar">
            <button 
              className="vl-toolbar__filter-btn"
              onClick={() => setShowFilters(true)}
            >
              <FaFilter /> Filters
            </button>
            
            <div className="vl-toolbar__views">
              <button 
                className={`vl-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <FaList /> List
              </button>
              <button 
                className={`vl-view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <FaTh /> Grid
              </button>
            </div>
            
            <div className="vl-toolbar__sort">
              <label>Sort by:</label>
              <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
                <option value="relevance">Relevance</option>
                <option value="rating">Rating</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="reviews">Most Reviews</option>
              </select>
            </div>
          </div>

          {/* Vendor Cards */}
          <div className={`vl-grid vl-grid--${viewMode}`}>
            {filteredVendors.length > 0 ? (
              filteredVendors.map(vendor => (
                <div key={vendor.id} className="vl-card" onClick={() => {
                  const base = new URL(window.location);
                  base.searchParams.set('page', 'vendor-detail');
                  base.searchParams.set('id', vendor._id || vendor.id);
                  base.searchParams.set('type', currentCategory);
                  window.open(base.toString(), '_blank');
                }} style={{ cursor: 'pointer' }}>
                  <div className="vl-card__image">
                    <img src={vendor.image} alt={vendor.name} />
                    <button 
                      className={`vl-card__fav ${vendor.isFavorite ? 'is-active' : ''}`}
                      onClick={() => toggleFavorite(vendor.id)}
                    >
                      <FaHeart />
                    </button>
                    {vendor.isHandpicked && (
                      <div className="vl-card__badge">
                        handpicked
                      </div>
                    )}
                  </div>
                  
                  <div className="vl-card__body">
                    <div className="vl-card__header">
                      <h3>{vendor.name}</h3>
                      <div className="vl-rating">
                        <FaStar className="vl-rating__star" />
                        <span>{vendor.rating}</span>
                        <span className="vl-rating__reviews">({vendor.reviews} reviews)</span>
                      </div>
                    </div>
                    
                    <div className="vl-card__details">
                      <div className="vl-location">
                        <FaMapMarkerAlt />
                        <span>{vendor.location}</span>
                      </div>
                      
                      {vendor.services && (
                        <div className="vl-services">
                          <span className="vl-service-tag">{vendor.services}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="vl-pricing">
                      {vendor.price && (
                        <div className="vl-price">
                          <span className="vl-price__value">{vendor.price}</span>
                          <span className="vl-price__unit">{vendor.priceUnit}</span>
                        </div>
                      )}
                      {vendor.vegPrice && (
                        <div className="vl-price">
                          <span className="vl-price__label">Veg</span>
                          <span className="vl-price__value">{vendor.vegPrice}</span>
                          <span className="vl-price__unit">per plate</span>
                        </div>
                      )}
                      {vendor.nonVegPrice && (
                        <div className="vl-price">
                          <span className="vl-price__label">Non veg</span>
                          <span className="vl-price__value">{vendor.nonVegPrice}</span>
                          <span className="vl-price__unit">per plate</span>
                        </div>
                      )}
                    </div>
                    
                    {vendor.capacity && (
                      <div className="vl-meta">
                        <div className="vl-meta__capacity">
                          <FaUsers />
                          <span>{vendor.capacity}</span>
                        </div>
                        {vendor.rooms && (
                          <div className="vl-meta__rooms">
                            <span>{vendor.rooms} Rooms</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {vendor.features && (
                      <div className="vl-features">
                        {vendor.features.slice(0, 2).map((feature, idx) => (
                          <span key={idx} className="vl-feature">{feature}</span>
                        ))}
                        {vendor.features.length > 2 && (
                          <span className="vl-feature vl-feature--more">+{vendor.features.length - 2} more</span>
                        )}
                      </div>
                    )}
                    
                    <div className="vl-card__actions">
                      <button className="vl-btn-contact">
                        <FaPhone /> Contact
                      </button>
                      <button className="vl-btn-more">+7 more</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="vl-empty">
                <h3 className="vl-empty__title">There are no such vendors</h3>
                <p className="vl-empty__text">Try adjusting your filters or search criteria to find more vendors.</p>
              </div>
            )}
          </div>

          {/* Load More Button */}
          <div className="vl-load-more">
            <button className="vl-btn-load-more">Load More Vendors</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorListingPage;
