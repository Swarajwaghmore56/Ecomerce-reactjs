import React from "react";

const HeroSection = () => {
  return (
    <div className="bg-light text-center d-flex align-items-center" style={{ height: "90vh" }}>
      <div className="container">
        <h1 className="display-4 fw-bold">Welcome to My Website</h1>
        <p className="lead">
          Build modern websites easily using React and Bootstrap
        </p>
        <button className="btn btn-primary btn-lg mt-3">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default HeroSection;