import React, { useState, useEffect } from 'react';
import { getMechanics } from '../services/api';

const SearchBar = ({ setSearchResults, setLoading }) => {
  const [city, setCity] = useState('');
  const [service, setService] = useState('');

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

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const params = {};
      if (city) params.city = city;
      if (service) params.service = service;
      
      const response = await getMechanics(params);
      setSearchResults(response.data);
    } catch (error) {
      console.error('Error searching mechanics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchAllMechanics = async () => {
      setLoading(true);
      try {
        const response = await getMechanics();
        setSearchResults(response.data);
      } catch (error) {
        console.error('Error fetching mechanics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllMechanics();
  }, [setSearchResults, setLoading]);

  return (
    <form onSubmit={handleSearch} className="search-form">
      <div className="row g-2">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="">All Services</option>
            {services.map((s, index) => (
              <option key={index} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <button type="submit" className="btn btn-primary w-100">
            Search
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;