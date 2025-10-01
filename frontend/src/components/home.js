import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaTools, FaUserPlus, FaStar } from 'react-icons/fa';
import SearchBar from './SearchBar';

const Home = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <div className="home">
      <div className="hero bg-dark text-white py-5 mb-4">
        <div className="container text-center">
          <h1 className="display-4 mb-4">Find Motorcycle Mechanics Near You</h1>
          <p className="lead mb-4">Connect with trusted, certified motorcycle mechanics in your area</p>
          <SearchBar setSearchResults={setSearchResults} setLoading={setLoading} />
          <div className="mt-4">
            <Link to="/mechanics" className="btn btn-primary btn-lg me-2">
              <FaSearch className="me-2" /> Browse Mechanics
            </Link>
            <Link to="/register" className="btn btn-outline-light btn-lg">
              <FaUserPlus className="me-2" /> Register as Mechanic
            </Link>
          </div>
        </div>
      </div>

      <div className="container">
        <h2 className="text-center mb-4">How It Works</h2>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <div className="card-body">
                <FaSearch className="fa-3x text-primary mb-3" />
                <h5 className="card-title">Search</h5>
                <p className="card-text">Enter your location and the service you need to find mechanics near you.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <div className="card-body">
                <FaTools className="fa-3x text-primary mb-3" />
                <h5 className="card-title">Choose</h5>
                <p className="card-text">Browse mechanic profiles, read reviews, and select the one that fits your needs.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <div className="card-body">
                <FaStar className="fa-3x text-primary mb-3" />
                <h5 className="card-title">Connect</h5>
                <p className="card-text">Contact the mechanic directly to schedule service or get a quote.</p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-center mb-4">Featured Mechanics</h2>
        <div className="row">
          {searchResults.length > 0 ? (
            searchResults.slice(0, 3).map(mechanic => (
              <div className="col-md-4 mb-4" key={mechanic._id}>
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">{mechanic.businessName}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">{mechanic.city}</h6>
                    <div className="mb-2">
                      {mechanic.services.map((service, index) => (
                        <span key={index} className="badge bg-primary me-1">{service}</span>
                      ))}
                    </div>
                    <p className="card-text">{mechanic.description.substring(0, 100)}...</p>
                    <Link to={`/mechanics/${mechanic._id}`} className="btn btn-sm btn-primary">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>Search for mechanics to see featured results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;