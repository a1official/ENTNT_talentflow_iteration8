import React, { useState, useEffect } from 'react';
import './AssessmentViewer.css';

const AssessmentViewer = ({ assessmentId, onBack, onEdit }) => {
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAssessment = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/assessments/${assessmentId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load assessment');
        setAssessment(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    if (assessmentId) {
      loadAssessment();
    }
  }, [assessmentId]);

  if (loading) {
    return (
      <div className="assessment-viewer">
        <div className="assessment-viewer-header">
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back to Assessments
          </button>
        </div>
        <div className="loading-state">Loading assessment...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="assessment-viewer">
        <div className="assessment-viewer-header">
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back to Assessments
          </button>
        </div>
        <div className="error-state">
          <h3>Error Loading Assessment</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="assessment-viewer">
        <div className="assessment-viewer-header">
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back to Assessments
          </button>
        </div>
        <div className="error-state">Assessment not found</div>
      </div>
    );
  }

  const sections = assessment.sections || assessment.rounds || [];

  return (
    <div className="assessment-viewer">
      <div className="assessment-viewer-header">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Assessments
        </button>
        <div className="assessment-viewer-title">
          <h2>{assessment.title}</h2>
          <div className="assessment-meta">
            <span className="assessment-time-limit">
              Time Limit: {assessment.timeLimit || 60} minutes
            </span>
            <span className="assessment-status">
              Status: {assessment.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
      </div>

      {assessment.description && (
        <div className="assessment-description">
          <h3>Description</h3>
          <p>{assessment.description}</p>
        </div>
      )}

      <div className="assessment-sections">
        <h3>Assessment Structure</h3>
        <div className="sections-overview">
          <div className="overview-stats">
            <div className="stat">
              <span className="stat-number">{sections.length}</span>
              <span className="stat-label">Rounds</span>
            </div>
            <div className="stat">
              <span className="stat-number">
                {sections.reduce((total, section) => total + (section.questions?.length || 0), 0)}
              </span>
              <span className="stat-label">Total Questions</span>
            </div>
            <div className="stat">
              <span className="stat-number">
                {sections.reduce((total, section) => 
                  total + (section.questions?.filter(q => q.required).length || 0), 0
                )}
              </span>
              <span className="stat-label">Required Questions</span>
            </div>
          </div>
        </div>

        {sections.map((section, sectionIndex) => (
          <div key={section.id || sectionIndex} className="section-detail">
            <div className="section-header">
              <h4>
                <span className="section-number">Round {sectionIndex + 1}</span>
                {section.title}
              </h4>
              <div className="section-meta">
                <span className="question-count">
                  {section.questions?.length || 0} questions
                </span>
              </div>
            </div>
            
            {section.description && (
              <p className="section-description">{section.description}</p>
            )}

            <div className="questions-list">
              {(section.questions || []).map((question, questionIndex) => (
                <div key={question.id || questionIndex} className="question-preview">
                  <div className="question-header">
                    <span className="question-number">Q{questionIndex + 1}</span>
                    <span className="question-type">{question.type}</span>
                    {question.required && <span className="required-badge">Required</span>}
                  </div>
                  
                  <div className="question-content">
                    <p className="question-text">{question.label}</p>
                    
                    {question.placeholder && (
                      <p className="question-placeholder">
                        <em>Placeholder: {question.placeholder}</em>
                      </p>
                    )}
                    
                    {question.options && (
                      <div className="question-options">
                        <strong>Options:</strong>
                        <ul>
                          {question.options.map((option, optionIndex) => (
                            <li key={optionIndex}>{option}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {question.validation && (
                      <div className="question-validation">
                        <strong>Validation:</strong>
                        {question.validation.min !== undefined && (
                          <span> Min: {question.validation.min}</span>
                        )}
                        {question.validation.max !== undefined && (
                          <span> Max: {question.validation.max}</span>
                        )}
                        {question.validation.maxLength && (
                          <span> Max Length: {question.validation.maxLength}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="assessment-actions">
        <button 
          className="btn btn-primary"
          onClick={() => onEdit && onEdit(assessmentId)}
        >
          Edit Assessment
        </button>
        <button className="btn btn-secondary">
          Preview as Candidate
        </button>
        <button className="btn btn-outline">
          Export Assessment
        </button>
      </div>
    </div>
  );
};

export default AssessmentViewer;