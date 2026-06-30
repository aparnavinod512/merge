// src/MergeAlgorithm.js
import React, { useState } from 'react';

const MergeAlgorithm = () => {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [result, setResult] = useState('');

  const handleMerge = () => {
    // Example merge logic (concatenate strings)
    setResult(`${input1} ${input2}`);
  };

  return (
    <div>
      <h2>Merge Algorithm</h2>
      <input
        type="text"
        placeholder="First input"
        value={input1}
        onChange={(e) => setInput1(e.target.value)}
      />
      <input
        type="text"
        placeholder="Second input"
        value={input2}
        onChange={(e) => setInput2(e.target.value)}
      />
      <button onClick={handleMerge}>Merge</button>
      <div>
        <h3>Result:</h3>
        <p>{result}</p>
      </div>
    </div>
  );
};

export default MergeAlgorithm;