import React, { useState, useEffect } from 'react';
import './AssessmentEditor.css';

const AssessmentEditor = ({ assessmentId, onSave, onCancel }) => {
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch(`/api/assessments/${assessmentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(assessment)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save assessment');
      onSave && onSave(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const updateAssessment = (field, value) => {
    setAssessment(prev => ({ ...prev, [field]: value }));
  };

  const updateSection = (sectionIndex, field, value) => {
    setAssessment(prev => ({
      ...prev,
      sections: prev.sections.map((section, index) =>
        index === sectionIndex ? { ...section, [field]: value } : section
      )
    }));
  };

  const updateQuestion = (sectionIndex, questionIndex, field, value) => {
    setAssessment(prev => ({
      ...prev,
      sections: prev.sections.map((section, sIndex) =>
        sIndex === sectionIndex
          ? {
              ...section,
              questions: section.questions.map((question, qIndex) =>
                qIndex === questionIndex ? { ...question, [field]: value } : question
              )
            }
          : section
      )
    }));
  };

  const addQuestion = (sectionIndex) => {
    const newQuestion = {
      id: Date.now(),
      type: 'single',
      label: 'New Question',
      required: true,
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4']
    };

    setAssessment(prev => ({
      ...prev,
      sections: prev.sections.map((section, index) =>
        index === sectionIndex
          ? { ...section, questions: [...section.questions, newQuestion] }
          : section
      )
    }));
  };

  const removeQuestion = (sectionIndex, questionIndex) => {
    setAssessment(prev => ({
      ...prev,
      sections: prev.sections.map((section, sIndex) =>
        sIndex === sectionIndex
          ? {
              ...section,
              questions: section.questions.filter((_, qIndex) => qIndex !== questionIndex)
            }
          : section
      )
    }));
  };

  const addOption = (sectionIndex, questionIndex) => {
    updateQuestion(sectionIndex, questionIndex, 'options', [
      ...(assessment.sections[sectionIndex].questions[questionIndex].options || []),
      'New Option'
    ]);
  };

  const updateOption = (sectionIndex, questionIndex, optionIndex, value) => {
    const currentOptions = assessment.sections[sectionIndex].questions[questionIndex].options || [];
    const newOptions = currentOptions.map((option, index) =>
      index === optionIndex ? value : option
    );
    updateQuestion(sectionIndex, questionIndex, 'options', newOptions);
  };

  const removeOption = (sectionIndex, questionIndex, optionIndex) => {
    const currentOptions = assessment.sections[sectionIndex].questions[questionIndex].options || [];
    const newOptions = currentOptions.filter((_, index) => index !== optionIndex);
    updateQuestion(sectionIndex, questionIndex, 'options', newOptions);
  };

  if (loading) {
    return (
      <div className="assessment-editor">
        <div className="editor-header">
          <button className="btn btn-secondary" onClick={onCancel}>
            ← Cancel
          </button>
        </div>
        <div className="loading-state">Loading assessment for editing...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="assessment-editor">
        <div className="editor-header">
          <button className="btn btn-secondary" onClick={onCancel}>
            ← Cancel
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
      <div className="assessment-editor">
        <div className="editor-header">
          <button className="btn btn-secondary" onClick={onCancel}>
            ← Cancel
          </button>
        </div>
        <div className="error-state">Assessment not found</div>
      </div>
    );
  }

  return (
    <div className="assessment-editor">
      <div className="editor-header">
        <button className="btn btn-secondary" onClick={onCancel}>
          ← Cancel
        </button>
        <h2>Edit Assessment</h2>
        <div className="editor-actions">
          <button 
            className="btn btn-primary" 
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="editor-content">
        <div className="assessment-basic-info">
          <div className="form-group">
            <label>Assessment Title</label>
            <input
              type="text"
              value={assessment.title || ''}
              onChange={(e) => updateAssessment('title', e.target.value)}
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={assessment.description || ''}
              onChange={(e) => updateAssessment('description', e.target.value)}
              className="form-textarea"
              rows="3"
            />
          </div>
          
          <div className="form-group">
            <label>Time Limit (minutes)</label>
            <input
              type="number"
              value={assessment.timeLimit || 60}
              onChange={(e) => updateAssessment('timeLimit', parseInt(e.target.value))}
              className="form-input"
              min="1"
              max="300"
            />
          </div>
        </div>

        <div className="sections-editor">
          {(assessment.sections || []).map((section, sectionIndex) => (
            <div key={section.id || sectionIndex} className="section-editor">
              <div className="section-header">
                <h3>Round {sectionIndex + 1}</h3>
              </div>
              
              <div className="form-group">
                <label>Round Title</label>
                <input
                  type="text"
                  value={section.title || ''}
                  onChange={(e) => updateSection(sectionIndex, 'title', e.target.value)}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label>Round Description</label>
                <textarea
                  value={section.description || ''}
                  onChange={(e) => updateSection(sectionIndex, 'description', e.target.value)}
                  className="form-textarea"
                  rows="2"
                />
              </div>

              <div className="questions-editor">
                <div className="questions-header">
                  <h4>Questions</h4>
                  <button
                    className="btn btn-outline"
                    onClick={() => addQuestion(sectionIndex)}
                  >
                    + Add Question
                  </button>
                </div>

                {(section.questions || []).map((question, questionIndex) => (
                  <div key={question.id || questionIndex} className="question-editor">
                    <div className="question-header">
                      <span className="question-number">Q{questionIndex + 1}</span>
                      <select
                        value={question.type || 'single'}
                        onChange={(e) => updateQuestion(sectionIndex, questionIndex, 'type', e.target.value)}
                        className="question-type-select"
                      >
                        <option value="single">Single Choice</option>
                        <option value="multi">Multiple Choice</option>
                        <option value="short">Short Text</option>
                        <option value="long">Long Text</option>
                        <option value="numeric">Numeric</option>
                      </select>
                      <button
                        className="btn btn-danger btn-small"
                        onClick={() => removeQuestion(sectionIndex, questionIndex)}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="form-group">
                      <label>Question Text</label>
                      <textarea
                        value={question.label || ''}
                        onChange={(e) => updateQuestion(sectionIndex, questionIndex, 'label', e.target.value)}
                        className="form-textarea"
                        rows="2"
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        <input
                          type="checkbox"
                          checked={question.required || false}
                          onChange={(e) => updateQuestion(sectionIndex, questionIndex, 'required', e.target.checked)}
                        />
                        Required Question
                      </label>
                    </div>

                    {(question.type === 'single' || question.type === 'multi') && (
                      <div className="options-editor">
                        <div className="options-header">
                          <label>Answer Options</label>
                          <button
                            className="btn btn-outline btn-small"
                            onClick={() => addOption(sectionIndex, questionIndex)}
                          >
                            + Add Option
                          </button>
                        </div>
                        {(question.options || []).map((option, optionIndex) => (
                          <div key={optionIndex} className="option-editor">
                            <input
                              type="text"
                              value={option}
                              onChange={(e) => updateOption(sectionIndex, questionIndex, optionIndex, e.target.value)}
                              className="form-input"
                              placeholder={`Option ${optionIndex + 1}`}
                            />
                            <button
                              className="btn btn-danger btn-small"
                              onClick={() => removeOption(sectionIndex, questionIndex, optionIndex)}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {(question.type === 'short' || question.type === 'long') && (
                      <div className="form-group">
                        <label>Placeholder Text</label>
                        <input
                          type="text"
                          value={question.placeholder || ''}
                          onChange={(e) => updateQuestion(sectionIndex, questionIndex, 'placeholder', e.target.value)}
                          className="form-input"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssessmentEditor;