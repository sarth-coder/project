import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMechanicById, addReview } from '../services/api';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaStar, FaClock } from 'react-icons/fa';

const MechanicDetail = () => {
  const { id } = useParams();
  const [mechanic, setMechanic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchMechanic = async () => {
      setLoading(true);
      try {
        const response = await getMechanicById(id);
        setMechanic(response.data);
      } catch (error) {
        console.error('Error fetching mechanic details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMechanic();

    // Check if user is logged in (for demo purposes)
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, [id]);

  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setReview(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please log in to submit a review');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await addReview(id, review, token);
      
      // Refresh mechanic data to include new review
      const response = await getMechanicById(id);
      setMechanic(response.data);
      
      // Reset review form
      setReview({ rating: 5, comment: '' });
      
      alert('Review submitted successfully!');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!mechanic) {
    return (
      <div className="alert alert-danger text-center">
        Mechanic not found
      </div>
    );
  }

  return (
    <div className="mechanic-detail">
      <div className="container">
        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-md-8">
                <h1>{mechanic.businessName}</h1>
                <h3 className="text-muted">{mechanic.ownerName}</h3>
                
                <div className="mb-3">
                  {mechanic.services.map((service, index) => (
                    <span key={index} className="badge bg-primary me-1">{service}</span>
                  ))}
                </div>
                
                <div className="mb-3">
                  <div className="d-flex align-items-center mb-2">
                    <FaMapMarkerAlt className="text-danger me-2" />
                    <span>{mechanic.address}, {mechanic.city}</span>
                  </div>
                  
                  <div className="d-flex align-items-center mb-2">
                    <FaPhone className="text-success me-2" />
                    <span>{mechanic.phone}</span>
                  </div>
                  
                  <div className="d-flex align-items-center mb-2">
                    <FaEnvelope className="text-info me-2" />
                    <span>{mechanic.email}</span>
                  </div>
                  
                  <div className="d-flex align-items-center">
                    <FaClock className="text-warning me-2" />
                    <span>{mechanic.hours}</span>
                  </div>
                </div>
                
                <p>{mechanic.description}</p>
              </div>
              
              <div className="col-md-4">
                <div className="card">
                  <div className="card-body text-center">
                    {mechanic.rating > 0 ? (
                      <>
                        <h2 className="text-warning">
                          <FaStar /> {mechanic.rating.toFixed(1)}
                        </h2>
                        <p className="text-muted">({mechanic.reviews.length} reviews)</p>
                      </>
                    ) : (
                      <p className="text-muted">No reviews yet</p>
                    )}
                    
                    <a href={`tel:${mechanic.phone}`} className="btn btn-success btn-lg w-100 mb-2">
                      Call Now
                    </a>
                    <a 
                      href={`https://maps.google.com/?q=${encodeURIComponent(mechanic.address + ', ' + mechanic.city)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary w-100"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-md-8">
            <h3 className="mb-4">Reviews</h3>
            
            {mechanic.reviews.length > 0 ? (
              mechanic.reviews.map((review, index) => (
                <div key={index} className="card mb-3">
                  <div className="card-body">
                    <div className="d-flex justify-content-between">
                      <h5 className="card-title">{review.user?.name || 'Anonymous'}</h5>
                      <div>
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={i < review.rating ? 'text-warning' : 'text-muted'} 
                          />
                        ))}
                      </div>
                    </div>
                    <h6 className="card-subtitle mb-2 text-muted">
                      {new Date(review.date).toLocaleDateString()}
                    </h6>
                    <p className="card-text">{review.comment}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="alert alert-info">
                No reviews yet. Be the first to review!
              </div>
            )}
          </div>
          
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title">Add a Review</h4>
                {user ? (
                  <form onSubmit={handleSubmitReview}>
                    <div className="mb-3">
                      <label htmlFor="rating" className="form-label">Rating</label>
                      <select 
                        className="form-select" 
                        id="rating"
                        name="rating"
                        value={review.rating}
                        onChange={handleReviewChange}
                      >
                        <option value="1">1 Star</option>
                        <option value="2">2 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="5">5 Stars</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="comment" className="form-label">Comment</label>
                      <textarea 
                        className="form-control" 
                        id="comment"
                        name="comment"
                        rows="3"
                        value={review.comment}
                        onChange={handleReviewChange}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                      Submit Review
                    </button>
                  </form>
                ) : (
                  <div className="alert alert-warning">
                    Please <Link to="/login">log in</Link> to add a review.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicDetail;