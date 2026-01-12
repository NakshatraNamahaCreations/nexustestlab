import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { FaArrowRight, FaTimes } from "react-icons/fa";
import "./JobsCareers.css";

const jobs = [
  {
    title: "Marketing Manager",
    location: "Bangalore",
    experience: "5+ Years",
    type: "Full Time",
    description:
      "We are looking for an experienced Marketing Manager to lead brand strategy, campaigns, and digital initiatives.",
    responsibilities: [
      "Plan and execute marketing campaigns",
      "Manage digital and offline marketing",
      "Track KPIs and ROI",
      "Coordinate with internal teams",
    ],
    requirements: [
      "MBA or equivalent",
      "Strong communication skills",
      "Experience in B2B marketing",
    ],
  },
  {
    title: "Water Quality Analyst",
    location: "Mysore",
    experience: "2+ Years",
    type: "Full Time",
    description:
      "Responsible for testing and analyzing water samples to ensure regulatory compliance.",
    responsibilities: [
      "Conduct water quality tests",
      "Prepare test reports",
      "Ensure NABL compliance",
    ],
    requirements: [
      "BSc / MSc Chemistry or Environmental Science",
      "Lab testing experience",
    ],
  },
  {
    title: "Environmental Testing Specialist",
    location: "Bangalore",
    experience: "3+ Years",
    type: "Full Time",
    description:
      "Handle environmental testing projects related to air, water, and soil analysis.",
    responsibilities: [
      "Environmental sample analysis",
      "Documentation and reporting",
      "Client coordination",
    ],
    requirements: [
      "Environmental Science background",
      "Knowledge of testing standards",
    ],
  },
];

export default function JobsCareers() {
  const [selectedJob, setSelectedJob] = useState(null);
    const navigate = useNavigate();

  // 🔹 Navigate to apply page with job title
const handleApply = (jobTitle) => {
  navigate(`/apply?job=${encodeURIComponent(jobTitle)}`);
};


  return (
    <>
      <section className="careers">
        <div className="container-fluid">
          <h2 className="careers-title">Current Openings</h2>

          <div className="jobs-list">
            {jobs.map((job, index) => (
              <div
                className="job-row"
                key={index}
                onClick={() => setSelectedJob(job)}
              >
                <div className="job-info">
                  <h4>{job.title}</h4>
                  <span>
                    {job.type} · {job.location} · {job.experience}
                  </span>
                </div>

                {/* APPLY BUTTON (LIST) */}
                <button
                  className="apply-pill"
                  onClick={(e) => {
                    e.stopPropagation(); // stop modal open
                    handleApply(job.title);
                  }}
                >
                  Apply
                  <span className="arrow">
                    <FaArrowRight />
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selectedJob && (
        <div className="job-modal">
          <div className="job-modal-content">
            <button
              className="close-btn"
              onClick={() => setSelectedJob(null)}
            >
              <FaTimes />
            </button>

            <h3>{selectedJob.title}</h3>
            <p className="job-meta">
              {selectedJob.location} · {selectedJob.experience} ·{" "}
              {selectedJob.type}
            </p>

            <p className="job-desc">{selectedJob.description}</p>

            <h5>Responsibilities</h5>
            <ul>
              {selectedJob.responsibilities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <h5>Requirements</h5>
            <ul>
              {selectedJob.requirements.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            {/* APPLY BUTTON (MODAL) */}
            <button
              className="apply-btn"
              onClick={() => handleApply(selectedJob.title)}
            >
              Apply Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}
