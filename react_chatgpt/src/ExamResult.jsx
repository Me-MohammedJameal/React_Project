import React, { useState } from 'react';

const ExamResult = ({ marks, checkmark }) => {
  const [inputMarks, setInputMarks] = useState(marks); // Track input marks

  const handleInputChange = (e) => {
    setInputMarks(e.target.value); // Update marks as user types
  };

  const handleCheck = () => {
    checkmark(parseInt(inputMarks)); // Pass the updated inputMarks to checkmark
  };

  return (
    <div>
      <input
        type="number"
        value={inputMarks} // Bind the input field to the inputMarks state
        onChange={handleInputChange} // Update inputMarks as the user types
        placeholder="Enter your marks"
      />
      <br />
            {inputMarks >= 35 ? "🎉 You Passed!" : "❌ You Failed, try again."}
    </div>
  );
};

export default ExamResult;
