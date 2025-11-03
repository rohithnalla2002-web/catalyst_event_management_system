import React from "react";
import "./navbar.css"
import logo from "./logo.png"
import { useEffect,useState,useRef } from "react";
import { usePopup } from "./utils/popup";

function Navbar({ onNavigate }) {
     const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isVendorLoginOpen, setIsVendorLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [vendorEmail, setVendorEmail] = useState('');
  const [vendorPassword, setVendorPassword] = useState('');
  const [showVendorPassword, setShowVendorPassword] = useState(false);
  const navRef = useRef(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';
  const [authName, setAuthName] = useState(localStorage.getItem('authName') || '');
  const [isMobile, setIsMobile] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { showError, showSuccess } = usePopup();

  // Close menu if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
        setOpenDropdown(null);
      }
    }
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 992);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const toggleDropdown = (key) => {
    if (!isMobile) return;
    setOpenDropdown(prev => (prev === key ? null : key));
  };

  const navigateTo = (page, filters = {}) => {
    const url = new URL(window.location.href);
    if (page === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page);
    }
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.set(k, v);
    });
    window.location.assign(url.toString());
  };

  const handleVendorsClick = (e) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    navigateTo('vendors');
    setIsMenuOpen(false);
  };

  const openSignupInNewTab = () => {
    const url = new URL(window.location);
    url.searchParams.set('page', 'signup');
    window.open(url.toString(), '_blank');
  };

  const openVendorSignupInNewTab = () => {
    const url = new URL(window.location);
    url.searchParams.set('page', 'vendor-signup');
    window.open(url.toString(), '_blank');
  };

  const handleVendorCategoryClick = (category) => {
    navigateTo('vendors', { category });
    setIsMenuOpen(false);
  };

  const handleVenueClick = (venueType) => {
    navigateTo('venues', { venueType });
    setIsMenuOpen(false);
  };

  const handleCityClick = (city) => {
    navigateTo('venues', { city });
    setIsMenuOpen(false);
  };

  // Ensure mobile submenu item taps don't collapse parent before navigation
  const handleMobileClick = (callback) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    try { callback && callback(); } finally {
      setOpenDropdown(null);
      setIsMenuOpen(false);
    }
  };

  return (
    <>
    <nav className="navbar">
       <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        ☰
      </div>
      {/* Left: Logo & City Select */}
      <div className="navbar-left">
        
       <div className="logo">
  <img src={logo} alt="Catalyst Wedding" />
  <span>Catalyst Events</span>
</div>     
      </div>

      {/* Center: Navigation Links */}
      <ul className={`nav-links ${isMenuOpen ? "active" : ""}`} ref={navRef}>

        {/* Home */}
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate ? onNavigate('home') : navigateTo('home'); setIsMenuOpen(false); }} style={{ cursor: 'pointer' }}>🏠 Home</a>
        </li>

        {/* Venues */}
        <li className="dropdown" onClick={() => toggleDropdown('venues')}>
          <div className="dropdown-toggle-row">
            <span onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigateTo('venues'); setIsMenuOpen(false); }} style={{ cursor: 'pointer' }}>🏢 Venues</span>
            {isMobile && <span className={`caret ${openDropdown==='venues' ? 'open' : ''}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleDropdown('venues'); }}>▾</span>}
          </div>
          <div className="mega-menu">
            <div>
              <h4>By Type</h4>
              <p onClick={() => handleVenueClick('Banquet Halls')} style={{ cursor: 'pointer' }}>Banquet Halls</p>
              <p onClick={() => handleVenueClick('Marriage Garden / Lawns')} style={{ cursor: 'pointer' }}>Marriage Garden / Lawns</p>
              <p onClick={() => handleVenueClick('Wedding Resorts')} style={{ cursor: 'pointer' }}>Wedding Resorts</p>
              <p onClick={() => handleVenueClick('Small Function / Party Halls')} style={{ cursor: 'pointer' }}>Small Function / Party Halls</p>
              <p onClick={() => handleVenueClick('Destination Wedding Venues')} style={{ cursor: 'pointer' }}>Destination Wedding Venues</p>
              <p onClick={() => handleVenueClick('Kalyana Mandapams')} style={{ cursor: 'pointer' }}>Kalyana Mandapams</p>
              <p onClick={() => handleVenueClick('4 Star & Above Wedding Hotels')} style={{ cursor: 'pointer' }}>4 Star & Above Wedding Hotels</p>
              <p className="view-all" onClick={() => onNavigate && onNavigate('vendors')} style={{ cursor: 'pointer' }}>View all Venues</p>
            </div>
            <div>
              <h4>By City</h4>
              <p onClick={() => handleCityClick('Delhi NCR')} style={{ cursor: 'pointer' }}>Delhi NCR</p>
              <p onClick={() => handleCityClick('Mumbai')} style={{ cursor: 'pointer' }}>Mumbai</p>
              <p onClick={() => handleCityClick('Bangalore')} style={{ cursor: 'pointer' }}>Bangalore</p>
              <p onClick={() => handleCityClick('Pune')} style={{ cursor: 'pointer' }}>Pune</p>
              <p onClick={() => handleCityClick('Kolkata')} style={{ cursor: 'pointer' }}>Kolkata</p>
              <p onClick={() => handleCityClick('Jaipur')} style={{ cursor: 'pointer' }}>Jaipur</p>
              <p onClick={() => handleCityClick('Lucknow')} style={{ cursor: 'pointer' }}>Lucknow</p>
              <p onClick={() => handleCityClick('Hyderabad')} style={{ cursor: 'pointer' }}>Hyderabad</p>
              <p className="view-all" onClick={() => onNavigate && onNavigate('vendors')} style={{ cursor: 'pointer' }}>More</p>
            </div>
          </div>
          {isMobile && openDropdown==='venues' && (
            <div className="mobile-submenu">
              <div className="mobile-submenu-section">
                <h4>By Type</h4>
                <p onClick={handleMobileClick(() => handleVenueClick('Banquet Halls'))}>Banquet Halls</p>
                <p onClick={handleMobileClick(() => handleVenueClick('Marriage Garden / Lawns'))}>Marriage Garden / Lawns</p>
                <p onClick={handleMobileClick(() => handleVenueClick('Wedding Resorts'))}>Wedding Resorts</p>
                <p onClick={handleMobileClick(() => handleVenueClick('Small Function / Party Halls'))}>Small Function / Party Halls</p>
                <p onClick={handleMobileClick(() => handleVenueClick('Destination Wedding Venues'))}>Destination Wedding Venues</p>
                <p onClick={handleMobileClick(() => handleVenueClick('Kalyana Mandapams'))}>Kalyana Mandapams</p>
                <p onClick={handleMobileClick(() => handleVenueClick('4 Star & Above Wedding Hotels'))}>4 Star & Above Wedding Hotels</p>
                <p className="view-all" onClick={handleMobileClick(() => onNavigate && onNavigate('vendors'))}>View all Venues</p>
              </div>
              <div className="mobile-submenu-section">
                <h4>By City</h4>
                <p onClick={handleMobileClick(() => handleCityClick('Delhi NCR'))}>Delhi NCR</p>
                <p onClick={handleMobileClick(() => handleCityClick('Mumbai'))}>Mumbai</p>
                <p onClick={handleMobileClick(() => handleCityClick('Bangalore'))}>Bangalore</p>
                <p onClick={handleMobileClick(() => handleCityClick('Pune'))}>Pune</p>
                <p onClick={handleMobileClick(() => handleCityClick('Kolkata'))}>Kolkata</p>
                <p onClick={handleMobileClick(() => handleCityClick('Jaipur'))}>Jaipur</p>
                <p onClick={handleMobileClick(() => handleCityClick('Lucknow'))}>Lucknow</p>
                <p onClick={handleMobileClick(() => handleCityClick('Hyderabad'))}>Hyderabad</p>
                <p className="view-all" onClick={handleMobileClick(() => onNavigate && onNavigate('vendors'))}>More</p>
              </div>
            </div>
          )}
        </li>

        {/* Vendors */}
        <li className="dropdown" onClick={() => toggleDropdown('vendors')}>
          <div className="dropdown-toggle-row">
            <span onClick={handleVendorsClick} style={{ cursor: 'pointer' }}>👥 Vendors</span>
            {isMobile && <span className={`caret ${openDropdown==='vendors' ? 'open' : ''}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleDropdown('vendors'); }}>▾</span>}
          </div>
          <div className="mega-menu multi-col">
            <div>
              <h4>Photographers</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('photographers'); }}>Photographers</a>
              <h4>Makeup</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('makeup'); }}>Bridal Makeup</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('familyMakeup'); }}>Family Makeup</a>
              <h4>Planning & Decor</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('planners'); }}>Wedding Planners</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('decorators'); }}>Decorators</a>
              <h4>Virtual Planning</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('planners'); }}>Virtual planning</a>
              <h4>Mehndi</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('mehndi'); }}>Mehendi Artist</a>
            </div>
            <div>
              <h4>Music & Dance</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('entertainment'); }}>DJs</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('entertainment'); }}>Sangeet Choreographer</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('entertainment'); }}>Wedding Entertainment</a>
              <h4>Invites & Gifts</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('invitations'); }}>Invitations</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('invitations'); }}>Favors</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('invitations'); }}>Trousseau Packers</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('invitations'); }}>Invitation Gifts</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('invitations'); }}>Mehndi Favors</a>
              <a href="#" className="view-all" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('invitations'); }}>View All Invites & Gifts</a>
              <h4>Food</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('catering'); }}>Catering Services</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('catering'); }}>Cake</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('catering'); }}>Chaat & Food Stalls</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('catering'); }}>Bartenders</a>
              <a href="#" className="view-all" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('catering'); }}>View All Food</a>
            </div>
            <div>
              <h4>Pre Wedding Shoot</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('photographers'); }}>Pre Wedding Shoot Locations</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('photographers'); }}>Pre Wedding Photographers</a>
              <h4>Bridal Wear</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('bridalwear'); }}>Bridal Lehengas</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('bridalwear'); }}>Kanjeevaram / Silk Sarees</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('bridalwear'); }}>Cocktail Gowns</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('bridalwear'); }}>Trousseau Sarees</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('bridalwear'); }}>Bridal Lehenga on Rent</a>
              <a href="#" className="view-all" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('bridalwear'); }}>View All Bridal Wear</a>
              <h4>Groom Wear</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('groomwear'); }}>Sherwani</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('groomwear'); }}>Wedding Suits / Tuxes</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('groomwear'); }}>Sherwani On Rent</a>
              <a href="#" className="view-all" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('groomwear'); }}>View All Groom Wear</a>
            </div>
            <div>
              <h4>Jewellery & Accessories</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('jewellery'); }}>Jewellery</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('jewellery'); }}>Flower Jewellery</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('jewellery'); }}>Bridal Jewellery on Rent</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('jewellery'); }}>Accessories</a>
              <a href="#" className="view-all" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('jewellery'); }}>View All Jewellery & Accessories</a>
              <h4>Pandits</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('pandits'); }}>Wedding Pandits</a>
              <h4>Bridal Grooming</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); handleVendorCategoryClick('grooming'); }}>Beauty and Wellness</a>
            </div>
          </div>
          {isMobile && openDropdown==='vendors' && (
            <div className="mobile-submenu">
              <div className="mobile-submenu-section">
                <h4>Photographers</h4>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('photographers'))}>Photographers</a>
                <h4>Makeup</h4>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('familyMakeup'))}>Family Makeup</a>
                <h4>Planning & Decor</h4>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('planners'))}>Wedding Planners</a>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('decorators'))}>Decorators</a>
                <h4>Virtual Planning</h4>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('planners'))}>Virtual planning</a>
              </div>
              <div className="mobile-submenu-section">
                <h4>Mehndi</h4>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('mehndi'))}>Mehendi Artist</a>
                <h4>Music & Dance</h4>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('entertainment'))}>DJs</a>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('entertainment'))}>Sangeet Choreographer</a>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('entertainment'))}>Wedding Entertainment</a>
                <h4>Invites & Gifts</h4>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('invitations'))}>Invitations</a>
                <a href="#" onClick={handleMobileClick(() => handleVendorCategoryClick('invitations'))}>Favors</a>
                <a href="#" className="view-all" onClick={handleMobileClick(() => handleVendorCategoryClick('invitations'))}>View All Invites & Gifts</a>
              </div>
            </div>
          )}
        </li>

        {/* Photos */}
        <li className="dropdown" onClick={() => toggleDropdown('photos')}>
          <div className="dropdown-toggle-row">
            <span onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigateTo('photos'); setIsMenuOpen(false); }} style={{ cursor: 'pointer' }}>📸 Photos</span>
            {isMobile && <span className={`caret ${openDropdown==='photos' ? 'open' : ''}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleDropdown('photos'); }}>▾</span>}
          </div>
          <div className="mega-menu multi-col">
            <div>
              <h4>Outfit</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'outfitBridalLehenga' }); }}>Bridal Lehenga</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'outfitWeddingSarees' }); }}>Wedding Sarees</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'outfitEngagement' }); }}>Engagement</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'outfitMehndi' }); }}>Mehndi</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'outfitBlouseDesigns' }); }}>Blouse Designs</a>
              <a href="#" className="view-all" onClick={(e) => e.preventDefault()}>More</a>
            </div>
            <div>
              <h4>Jewellery & Accessories</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'jewelBridalJewellery' }); }}>Bridal Jewellery</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'jewelEngagementRings' }); }}>Engagement Rings</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'jewelFloral' }); }}>Floral Jewellery</a>
              <a href="#" className="view-all" onClick={(e) => e.preventDefault()}>More</a>
              <h4>Mehndi</h4>
              <p onClick={() => onNavigate && onNavigate('photos', { section: 'mehndiArabic' })}>Arabic</p>
              <p onClick={() => onNavigate && onNavigate('photos', { section: 'mehndiDesigns' })}>Mehndi Designs</p>
              <p onClick={() => onNavigate && onNavigate('photos', { section: 'mehndiSimple' })}>Simple</p>
              <p onClick={() => onNavigate && onNavigate('photos', { section: 'mehndiUnique' })}>Unique</p>
              <p className="view-all">More</p>
            </div>
            <div>
              <h4>Decor & Ideas</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'decorWedding' }); }}>Wedding Decor</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'decorBridalEntry' }); }}>Bridal Entry</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'decorGroomEntry' }); }}>Groom Entry</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'decorWeddingGames' }); }}>Wedding Games</a>
              <a href="#" className="view-all" onClick={(e) => e.preventDefault()}>More</a>
              <h4>Wedding Card Designs</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'cardsDesigns' }); }}>Designs</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'cardsGifts' }); }}>Wedding Gifts</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'cardsInvitations' }); }}>Wedding Invitations</a>
              <a href="#" className="view-all" onClick={(e) => e.preventDefault()}>More</a>
            </div>
            <div>
              <h4>Wedding Photography</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'photoPreWedding' }); }}>Pre Wedding Shoot</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'photoWedding' }); }}>Wedding</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'photoPoses' }); }}>Wedding Photoshoot & Poses</a>
              <a href="#" className="view-all" onClick={(e) => e.preventDefault()}>More</a>
              <h4>Groom Wear</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'groomSherwani' }); }}>Sherwani for Groom</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'groomSuits' }); }}>Wedding Suits for Groom</a>
              <a href="#" className="view-all" onClick={(e) => e.preventDefault()}>More</a>
              <h4>Bridal Makeup & Hair</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'makeupBridal' }); }}>Bridal Makeup</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'makeupHairstyles' }); }}>Bridal Hairstyles</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'makeupEngagement' }); }}>Engagement</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('photos', { section: 'makeupMehndi' }); }}>Mehndi</a>
              <a href="#" className="view-all" onClick={(e) => e.preventDefault()}>More</a>
            </div>
          </div>
          {isMobile && openDropdown==='photos' && (
            <div className="mobile-submenu">
              <div className="mobile-submenu-section">
                <h4>Outfit</h4>
                <a href="#" onClick={handleMobileClick(() => onNavigate && onNavigate('photos', { section: 'outfitBridalLehenga' }))}>Bridal Lehenga</a>
                <a href="#" onClick={handleMobileClick(() => onNavigate && onNavigate('photos', { section: 'outfitWeddingSarees' }))}>Wedding Sarees</a>
                <a href="#" onClick={handleMobileClick(() => onNavigate && onNavigate('photos', { section: 'outfitEngagement' }))}>Engagement</a>
                <a href="#" onClick={handleMobileClick(() => onNavigate && onNavigate('photos', { section: 'outfitMehndi' }))}>Mehndi</a>
              </div>
              <div className="mobile-submenu-section">
                <h4>Jewellery & Accessories</h4>
                <a href="#" onClick={handleMobileClick(() => onNavigate && onNavigate('photos', { section: 'jewelBridalJewellery' }))}>Bridal Jewellery</a>
                <a href="#" onClick={handleMobileClick(() => onNavigate && onNavigate('photos', { section: 'jewelEngagementRings' }))}>Engagement Rings</a>
                <a href="#" onClick={handleMobileClick(() => onNavigate && onNavigate('photos', { section: 'jewelFloral' }))}>Floral Jewellery</a>
              </div>
            </div>
          )}
        </li>

        {/* Real Weddings - removed */}

        {/* My Orders */}
        <li className="nav-link-simple" onClick={() => authName && onNavigate && onNavigate('my-orders')} style={{ cursor: 'pointer' }}>
          📋 My Orders
        </li>

        {/* E-Invites */}
        <li className="dropdown" onClick={() => toggleDropdown('invites')}>
          <div className="dropdown-toggle-row">
            <span onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigateTo('invites'); setIsMenuOpen(false); }} style={{ cursor: 'pointer' }}>🎉 E-Invites</span>
            {isMobile && <span className={`caret ${openDropdown==='invites' ? 'open' : ''}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleDropdown('invites'); }}>▾</span>}
          </div>
          <div className="mega-menu">
            <div>
              <h4>Wedding Invitation Maker</h4>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('invites', { section: 'cards' }); }}>Wedding Card Designs</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('invites', { section: 'videos' }); }}>Invitation Video Templates</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('invites', { section: 'saveTheDate' }); }}>Save the Date Templates</a>
            </div>
          </div>
          {isMobile && openDropdown==='invites' && (
            <div className="mobile-submenu">
              <div className="mobile-submenu-section">
                <h4>Wedding Invitation Maker</h4>
                <a href="#" onClick={handleMobileClick(() => navigateTo('invites', { section: 'cards' }))}>Wedding Card Designs</a>
                <a href="#" onClick={handleMobileClick(() => navigateTo('invites', { section: 'videos' }))}>Invitation Video Templates</a>
                <a href="#" onClick={handleMobileClick(() => navigateTo('invites', { section: 'saveTheDate' }))}>Save the Date Templates</a>
              </div>
            </div>
          )}
        </li>

        {/* Messaging */}
        <li className="nav-link-simple" onClick={() => onNavigate && onNavigate('messaging')} style={{ cursor: 'pointer' }}>
          💬 Messaging
        </li>

        {/* Tickets */}
        <li className="nav-link-simple" onClick={() => onNavigate && onNavigate('tickets')} style={{ cursor: 'pointer' }}>
          🎫 Tickets
        </li>
      </ul>

      {/* Right: Login */}
      <div className="navbar-right">
        {authName ? (
          <div className="user-menu" ref={userMenuRef}>
            <button className="user-menu-button" onClick={() => setIsUserMenuOpen(v => !v)}>Hello, {authName}</button>
            {isUserMenuOpen && (
              <div className="user-menu-dropdown" onClick={(e) => e.stopPropagation()}>
                <div className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); onNavigate && onNavigate('vendor-dashboard'); }}>Dashboard</div>
                <div className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); onNavigate && onNavigate('profile'); }}>Edit Profile</div>
                <div className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); onNavigate && onNavigate('vendor-add-service'); }}>Add Service</div>
                <div className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); onNavigate && onNavigate('vendor-my-services'); }}>My Services</div>
                <div className="user-menu-item" onClick={() => { setIsUserMenuOpen(false); onNavigate && onNavigate('vendor-orders'); }}>Orders</div>
                <div className="user-menu-item" onClick={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('authName');
                  setAuthName('');
                  setIsUserMenuOpen(false);
                }}>Logout</div>
              </div>
            )}
          </div>
        ) : (
          <button className="login-btn" onClick={() => onNavigate && onNavigate('login')}>Log In</button>
        )}
      </div>
    </nav>
    {isLoginOpen && (
      <div className="login-modal-overlay" onClick={() => setIsLoginOpen(false)}>
        <div className="login-modal" onClick={(e) => e.stopPropagation()}>
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Log in to continue</p>
          <div className="login-form-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="you@example.com" 
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />
          </div>
          <div className="login-form-group">
            <label>Password</label>
            <div className="password-input">
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="Enter your password" 
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
              <button className="show-password" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <button className="primary-login-btn" onClick={async () => {
            try {
              const res = await fetch(API_BASE + '/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: loginEmail, password: loginPassword })
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data.message || 'Login failed');
              localStorage.setItem('token', data.token);
              if (data.user?.name) localStorage.setItem('authName', data.user.name);
              setAuthName(data.user?.name || loginEmail);
              showSuccess('Logged in successfully');
              setIsLoginOpen(false);
            } catch (err) {
              showError(err.message);
            }
          }}>Log In</button>
          <div style={{ marginTop: '12px', textAlign: 'center' }}>
            <button className="link-btn" onClick={() => { setIsLoginOpen(false); setIsVendorLoginOpen(true); }}>Vendor Login</button>
          </div>
          <div className="login-footer">
            <span>Don't have an account?</span>
            <button className="link-btn" onClick={openSignupInNewTab}>Sign up</button>
          </div>
        </div>
      </div>
    )}
    {isVendorLoginOpen && (
      <div className="login-modal-overlay" onClick={() => setIsVendorLoginOpen(false)}>
        <div className="login-modal" onClick={(e) => e.stopPropagation()}>
          <h2>Vendor Login</h2>
          <p className="login-subtitle">Log in to manage your vendor profile</p>
          <div className="login-form-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="you@business.com" 
              value={vendorEmail}
              onChange={(e) => setVendorEmail(e.target.value)}
            />
          </div>
          <div className="login-form-group">
            <label>Password</label>
            <div className="password-input">
              <input 
                type={showVendorPassword ? 'text' : 'password'} 
                placeholder="Enter your password" 
                value={vendorPassword}
                onChange={(e) => setVendorPassword(e.target.value)}
              />
              <button className="show-password" onClick={() => setShowVendorPassword(!showVendorPassword)}>
                {showVendorPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <button className="primary-login-btn" onClick={async () => {
            try {
              const res = await fetch(API_BASE + '/vendors/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: vendorEmail, password: vendorPassword })
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data.message || 'Login failed');
              localStorage.setItem('token', data.token);
              if (data.vendor?.businessName) localStorage.setItem('authName', data.vendor.businessName);
              setAuthName(data.vendor?.businessName || vendorEmail);
              showSuccess('Vendor logged in successfully');
              setIsVendorLoginOpen(false);
              // Redirect to vendor dashboard
              onNavigate && onNavigate('vendor-dashboard');
            } catch (err) {
              showError(err.message);
            }
          }}>Log In</button>
          <div className="login-footer">
            <span>I don't have an account</span>
            <button className="link-btn" onClick={openVendorSignupInNewTab}>Register as Vendor</button>
          </div>
          <div className="login-footer">
            <span>forget password</span>
            <button className="link-btn" onClick={openVendorSignupInNewTab}>Rest password</button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

export default Navbar;
