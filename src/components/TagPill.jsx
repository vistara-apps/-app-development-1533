import React, { useState } from 'react';

const TagPill = ({ label, variant = 'default' }) => {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <button
      onClick={() => setIsSelected(!isSelected)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        isSelected
          ? 'bg-primary text-white'
          : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  );
};

export default TagPill;