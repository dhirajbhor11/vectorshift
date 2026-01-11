// textNode.js

import { useState, useRef, useEffect, useMemo } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  useEffect(() => {
    if (textareaRef.current) {
      // Reset height to auto to get the correct scrollHeight for shrinking
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  const handles = useMemo(() => {
    // Regex to find all instances of {{ variableName }}
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      matches.push(match[1]);
    }

    // Deduplicate matches
    const uniqueVariables = [...new Set(matches)];

    // Create target handles for each variable
    const targetHandles = uniqueVariables.map((variable, index) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${variable}`,
      style: { top: `${(index + 1) * 20 + 30}px`, background: '#555' }
    }));

    // Static source handle
    const sourceHandle = {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`
    };

    return [...targetHandles, sourceHandle];
  }, [currText, id]);

  const handleHeight = 25; // Approximate height per handle + margin
  const baseMinHeight = 80;
  const variableHandlesCount = handles.length - 1; // Subtract source handle
  const handlesMinHeight = (variableHandlesCount * handleHeight) + 50; // 50 for top padding/header

  const minHeight = Math.max(baseMinHeight, handlesMinHeight);

  return (
    <BaseNode
      id={id}
      label="Text"
      handles={handles}
      style={{ minHeight }}
    >
      <div>
        <label>
          Text:
          <textarea
            ref={textareaRef}
            name={`${id}-text`}
            value={currText}
            onChange={handleTextChange}
            style={{
              overflow: 'hidden',
              resize: 'none',
              width: '100%',
              boxSizing: 'border-box'
            }}
          />
        </label>
      </div>
    </BaseNode>
  );
}
