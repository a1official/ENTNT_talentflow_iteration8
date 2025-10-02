import React from 'react';
import './AssessmentCard.css';

const AssessmentCard = ({ assessment, onDeploy, onViewResults, onViewAssessment }) => {
  const roundsOrSections = Array.isArray(assessment.rounds)
    ? assessment.rounds
    : Array.isArray(assessment.sections) ? assessment.sections : [];

  const totalQuestions = roundsOrSections.reduce((total, section) => 
    total + (section.questions?.length || 0), 0
  );

  return (
    <div className="assessment-card">
      <div className="assessment-card-header">
        <h3 
          className="assessment-title-clickable" 
          onClick={() => onViewAssessment && onViewAssessment(assessment.jobId)}
          title="Click to view assessment details"
        >
          {assessment.title}
        </h3>
        <div className="assessment-meta">
          {assessment.timeLimit && (
            <span className="time-limit">{assessment.timeLimit} min</span>
          )}
          <span className={`status ${assessment.isActive ? 'active' : 'inactive'}`}>
            {assessment.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>
      
      <div className="assessment-card-details">
        <div className="detail-item">
          <span className="detail-label">Rounds:</span>
          <span className="detail-value">{roundsOrSections.length}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Questions:</span>
          <span className="detail-value">{totalQuestions}</span>
        </div>
        {assessment.description && (
          <p className="assessment-description">{assessment.description}</p>
        )}
      </div>
      
      <div className="assessment-card-actions">
        <button 
          className="btn btn-outline" 
          onClick={() => onViewAssessment && onViewAssessment(assessment.jobId)}
        >
          View Details
        </button>
        <button 
          className="btn btn-secondary" 
          onClick={() => onViewResults(assessment.id || assessment.jobId)}
        >
          View Results
        </button>
        <button className="btn btn-primary" onClick={onDeploy}>
          Deploy
        </button>
      </div>
    </div>
  );
};

export default AssessmentCard;
