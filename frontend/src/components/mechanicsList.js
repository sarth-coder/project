import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMechanics } from '../services/api';
import { FaMapMarkerAlt, FaPhone, FaStar } from 'react-icons/fa';

const MechanicsList = () => {
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    service: ''
  });

  const services = [
    'Repairs',
    'Customization',
    'Maintenance',
    'Towing',
    'Restoration',
    'Parts',
    'Paint',
    'Performance'
  ];

  useEffect(() => {
    const fetchMechanics = async () => {
      setLoading(true);
      try {
        const params = {};
        if (filters.city) params.city = filters.city;
        if (filters.service) params.service = filters.service;
        
        const response = await getMechanics(params);
        setMechanics(response.data);
      } catch (error) {
        console.error('Error fetching mechanics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMechanics();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="mechanics-list">
      <div className="container">
        <h1 className="mb-4">Find Motorcycle Mechanics</h1>
        
        <div className="card mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="cityFilter" className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  id="cityFilter"
                  name="city"
                  placeholder="Filter by city"
                  value={filters.city}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="serviceFilter" className="form-label">Service</label>
                <select
                  className="form-select"
                  id="serviceFilter"
                  name="service"
                  value={filters.service}
                  onChange={handleFilterChange}
                >
                  <option value="">All Services</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center my-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : mechanics.length === 0 ? (
          <div className="alert alert-info text-center">
            No mechanics found matching your criteria.
          </div>
        ) : (
          <div className="row">
            {mechanics.map(mechanic => (
              <div className="col-md-6 col-lg-4 mb-4" key={mechanic._id}>
                <div className="card h-100 mechanic-card">
                  <div className="card-body">
                    <h5 className="card-title">{mechanic.businessName}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">{mechanic.ownerName}</h6>
                    
                    <div className="mb-2">
                      {mechanic.services.map((service, index) => (
                        <span key={index} className="badge bg-primary me-1">{service}</span>
                      ))}
                    </div>
                    
                    <div className="d-flex align-items-center mb-2">
                      <FaMapMarkerAlt className="text-danger me-1" />
                      <span>{mechanic.city}</span>
                    </div>
                    
                    <div className="d-flex align-items-center mb-2">
                      <FaPhone className="text-success me-1" />
                      <span>{mechanic.phone}</span>
                    </div>
                    
                    {mechanic.rating > 0 && (
                      <div className="d-flex align-items-center mb-3">
                        <FaStar className="text-warning me-1" />
                        <span>{mechanic.rating.toFixed(1)}</span>
                        <span className="text-muted ms-1">({mechanic.reviews.length} reviews)</span>
                      </div>
                    )}
                    
                    <p className="card-text">{mechanic.description.substring(0, 100)}...</p>
                    
                    <Link to={`/mechanics/${mechanic._id}`} className="btn btn-primary w-100">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MechanicsList;