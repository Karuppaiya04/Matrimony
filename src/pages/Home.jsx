import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Users,
  Shield,
  Star,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import "./Home.css";

const Home = () => {
  const features = [
    {
      icon: <Users size={32} />,
      title: "Millions of Profiles",
      description:
        "Browse through millions of verified profiles from across the globe",
    },
    {
      icon: <Shield size={32} />,
      title: "100% Privacy",
      description:
        "Your privacy is our priority with secure and confidential matching",
    },
    {
      icon: <Star size={32} />,
      title: "Success Stories",
      description:
        "Join thousands of couples who found their perfect match here",
    },
  ];

  const steps = [
    {
      step: 1,
      title: "Register",
      description: "Create your profile with photos and details",
    },
    {
      step: 2,
      title: "Search",
      description: "Browse and search for compatible matches",
    },
    {
      step: 3,
      title: "Connect",
      description: "Send interests and start conversations",
    },
    {
      step: 4,
      title: "Meet",
      description: "Meet your perfect match and begin your journey",
    },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Find Your Perfect
              <span className="hero-highlight"> Life Partner</span>
            </h1>
            <p className="hero-description">
              Join millions of people finding their soulmate on
              MatrimonyConnect. Your perfect match is waiting for you.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-large">
                <Heart size={20} />
                Start Your Journey
              </Link>
              <Link to="/search" className="btn btn-outline btn-large">
                Browse Profiles
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">2M+</span>
                <span className="stat-label">Happy Marriages</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10M+</span>
                <span className="stat-label">Registered Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Countries</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder">
              <div className="heart-container">
                <Heart size={80} className="single-romantic-heart" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Why Choose MatrimonyConnect?</h2>
            <p className="section-description">
              We provide the best platform to find your life partner with
              advanced features and security
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="steps-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-description">
              Simple steps to find your perfect match
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{step.step}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
                <CheckCircle className="step-check" size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Find Your Soulmate?</h2>
            <p className="cta-description">
              Join thousands of success stories and find your perfect match
              today
            </p>
            <Link to="/register" className="btn btn-primary btn-large">
              Get Started Now
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
