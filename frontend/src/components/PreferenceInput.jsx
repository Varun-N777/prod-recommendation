import React, { useState } from 'react';

const PreferenceInput = ({ onSubmit, isLoading, error }) => {
  const [preference, setPreference] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (preference.trim()) {
      onSubmit(preference);
    }
  };

  return (
    <div className="preference-form">
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            className="preference-input"
            placeholder="E.g., I want a phone under $500 with a good camera..."
            value={preference}
            onChange={(e) => setPreference(e.target.value)}
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="btn-submit"
            disabled={isLoading || !preference.trim()}
          >
            {isLoading ? 'Thinking...' : 'Recommend'}
          </button>
        </div>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default PreferenceInput;
