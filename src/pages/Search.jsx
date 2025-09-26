import React, { useState } from "react";
import { Search as SearchIcon, Filter, SlidersHorizontal } from "lucide-react";
import ProfileCard from "../components/profile/ProfileCard";
import {
  mockProfiles,
  cities,
  professions,
  educationLevels,
  religions,
  maritalStatuses,
} from "../data/mockData";
import "./Search.css";

const Search = () => {
  const [searchFilters, setSearchFilters] = useState({
    ageMin: "",
    ageMax: "",
    location: "",
    profession: "",
    education: "",
    religion: "",
    maritalStatus: "",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProfiles, setFilteredProfiles] = useState(mockProfiles);
  const [sortBy, setSortBy] = useState("recent");
  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (field, value) => {
    setSearchFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSearch = () => {
    let filtered = mockProfiles.filter((profile) => {
      const matchesQuery =
        searchQuery === "" ||
        profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        profile.profession.toLowerCase().includes(searchQuery.toLowerCase()) ||
        profile.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesAge =
        (!searchFilters.ageMin ||
          profile.age >= parseInt(searchFilters.ageMin)) &&
        (!searchFilters.ageMax ||
          profile.age <= parseInt(searchFilters.ageMax));

      const matchesLocation =
        !searchFilters.location ||
        profile.location
          .toLowerCase()
          .includes(searchFilters.location.toLowerCase());

      const matchesProfession =
        !searchFilters.profession ||
        profile.profession
          .toLowerCase()
          .includes(searchFilters.profession.toLowerCase());

      const matchesEducation =
        !searchFilters.education ||
        profile.education
          .toLowerCase()
          .includes(searchFilters.education.toLowerCase());

      const matchesReligion =
        !searchFilters.religion ||
        profile.religion
          .toLowerCase()
          .includes(searchFilters.religion.toLowerCase());

      const matchesMaritalStatus =
        !searchFilters.maritalStatus ||
        profile.maritalStatus
          .toLowerCase()
          .includes(searchFilters.maritalStatus.toLowerCase());

      return (
        matchesQuery &&
        matchesAge &&
        matchesLocation &&
        matchesProfession &&
        matchesEducation &&
        matchesReligion &&
        matchesMaritalStatus
      );
    });

    // Sort profiles
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "age":
          return a.age - b.age;
        case "location":
          return a.location.localeCompare(b.location);
        default:
          return b.id - a.id; // Most recent (assuming higher id = more recent)
      }
    });

    setFilteredProfiles(filtered);
  };

  const clearFilters = () => {
    setSearchFilters({
      ageMin: "",
      ageMax: "",
      location: "",
      profession: "",
      education: "",
      religion: "",
      maritalStatus: "",
    });
    setSearchQuery("");
    setFilteredProfiles(mockProfiles);
  };

  const handleViewDetails = (profileId) => {
    const profile = mockProfiles.find((p) => p.id === profileId);
    alert(
      `Profile Details:\n\nName: ${profile.name}\nAge: ${profile.age}\nProfession: ${profile.profession}\nEducation: ${profile.education}\nLocation: ${profile.location}\nReligion: ${profile.religion}\nHeight: ${profile.height}\nMarital Status: ${profile.maritalStatus}`
    );
  };

  const handleShowInterest = (profileId) => {
    const profile = mockProfiles.find((p) => p.id === profileId);
    alert(
      `Interest sent to ${profile.name}! 💕\n\nThey will be notified about your interest.`
    );
  };

  return (
    <div className="search-page">
      <div className="search-container">
        {/* Search Header */}
        <div className="search-header">
          <h1 className="search-title">Find Your Perfect Match</h1>
          <p className="search-subtitle">
            Browse through thousands of verified profiles and find your soulmate
          </p>
        </div>

        {/* Search Bar */}
        <div className="search-bar-section">
          <div className="search-bar">
            <SearchIcon className="search-icon" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, profession, location..."
              className="search-input"
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <button className="search-button" onClick={handleSearch}>
              Search
            </button>
          </div>

          <button
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={20} />
            Filters
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="filters-section">
            <div className="filters-grid">
              <div className="filter-group">
                <label className="filter-label">Age Range</label>
                <div className="age-range">
                  <input
                    type="number"
                    placeholder="Min"
                    value={searchFilters.ageMin}
                    onChange={(e) =>
                      handleFilterChange("ageMin", e.target.value)
                    }
                    className="filter-input"
                  />
                  <span>to</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={searchFilters.ageMax}
                    onChange={(e) =>
                      handleFilterChange("ageMax", e.target.value)
                    }
                    className="filter-input"
                  />
                </div>
              </div>

              <div className="filter-group">
                <label className="filter-label">Location</label>
                <select
                  value={searchFilters.location}
                  onChange={(e) =>
                    handleFilterChange("location", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="">Any Location</option>
                  {cities.map((city) => (
                    <option key={city} value={city.toLowerCase()}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Profession</label>
                <select
                  value={searchFilters.profession}
                  onChange={(e) =>
                    handleFilterChange("profession", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="">Any Profession</option>
                  {professions.map((profession) => (
                    <option key={profession} value={profession.toLowerCase()}>
                      {profession}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Education</label>
                <select
                  value={searchFilters.education}
                  onChange={(e) =>
                    handleFilterChange("education", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="">Any Education</option>
                  {educationLevels.map((education) => (
                    <option key={education} value={education.toLowerCase()}>
                      {education}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Religion</label>
                <select
                  value={searchFilters.religion}
                  onChange={(e) =>
                    handleFilterChange("religion", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="">Any Religion</option>
                  {religions.map((religion) => (
                    <option key={religion} value={religion.toLowerCase()}>
                      {religion}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label className="filter-label">Marital Status</label>
                <select
                  value={searchFilters.maritalStatus}
                  onChange={(e) =>
                    handleFilterChange("maritalStatus", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="">Any Status</option>
                  {maritalStatuses.map((status) => (
                    <option
                      key={status}
                      value={status.toLowerCase().replace(" ", "-")}
                    >
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filter-actions">
              <button className="btn btn-secondary" onClick={clearFilters}>
                Clear Filters
              </button>
              <button className="btn btn-primary" onClick={handleSearch}>
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Results Section */}
        <div className="results-section">
          <div className="results-header">
            <h2 className="results-title">
              {filteredProfiles.length} profiles found
            </h2>
            <div className="sort-options">
              <label>Sort by:</label>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  handleSearch();
                }}
              >
                <option value="recent">Most Recent</option>
                <option value="age">Age</option>
                <option value="location">Location</option>
              </select>
            </div>
          </div>

          <div className="profiles-grid">
            {filteredProfiles.map((profile) => (
              <ProfileCard
                key={profile.id}
                profile={profile}
                onViewDetails={handleViewDetails}
                onInterest={handleShowInterest}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
