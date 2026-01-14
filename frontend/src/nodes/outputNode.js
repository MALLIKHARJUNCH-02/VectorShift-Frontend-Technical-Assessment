// outputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <div style={{width: 200, height: 120, border: '2px solid blue', borderRadius: 8}}>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-value`}
      />
      <div style={{textAlign: 'center', color: 'blue', fontSize: 20}}>
        <span>Output</span>
      </div>
      <div style={{margin: 10}}>
        <label>
          Name:
          <input style={{marginTop: 8}}
            type="text" 
            value={currName} 
            onChange={handleNameChange} 
          />
        </label>
        <label style={{marginTop: 10}}>
          Type:
          <select value={outputType} onChange={handleTypeChange} style={{marginTop: 5}}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </div>
  );
}
