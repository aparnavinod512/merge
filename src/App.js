import React, { useState } from 'react';

function App() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [result, setResult] = useState('');
  const [mergeType, setMergeType] = useState('concat');

  const handleMerge = () => {
    let mergedResult = '';
    switch (mergeType) {
      case 'concat':
        mergedResult = `${input1} ${input2}`;
        break;
      case 'interleave':
        mergedResult = interleaveStrings(input1, input2);
        break;
      default:
        mergedResult = `${input1} ${input2}`;
    }
    setResult(mergedResult);
  };

  const interleaveStrings = (str1, str2) => {
    let result = '';
    const maxLength = Math.max(str1.length, str2.length);
    for (let i = 0; i < maxLength; i++) {
      if (i < str1.length) result += str1[i];
      if (i < str2.length) result += str2[i];
    }
    return result;
  };

  return (
    <div style={{
      backgroundColor: '#f0f4f8',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif',
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        maxWidth: '500px',
        width: '100%',
      }}>
        <h1 style={{
          textAlign: 'center',
          marginBottom: '20px',
          color: '#333',
        }}>Merge Algorithm Project</h1>

        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="First input"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '10px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '1em',
            }}
          />
          <input
            type="text"
            placeholder="Second input"
            value={input2}
            onChange={(e) => setInput2(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '1em',
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="mergeType" style={{ marginRight: '10px', fontWeight: 'bold' }}>Merge Type:</label>
          <select
            id="mergeType"
            value={mergeType}
            onChange={(e) => setMergeType(e.target.value)}
            style={{
              padding: '10px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '1em',
            }}
          >
            <option value="concat">Concatenate</option>
            <option value="interleave">Interleave</option>
          </select>
        </div>

        <button
          onClick={handleMerge}
          style={{
            width: '100%',
            padding: '15px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1.1em',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
        >
          Merge
        </button>

        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#e0f7fa',
          borderRadius: '10px',
        }}>
          <h3 style={{ textAlign: 'center', marginBottom: '10px', color: '#00796b' }}>Result:</h3>
          <p style={{
            fontSize: '1.2em',
            textAlign: 'center',
            color: '#004d40',
            margin: 0,
            wordBreak: 'break-word',
          }}>{result}</p>
        </div>
      </div>
    </div>
  );
}

export default App;