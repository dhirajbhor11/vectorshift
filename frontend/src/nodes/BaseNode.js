// BaseNode.js

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, label, children, handles = [], style = {} }) => {
    return (
        <div style={{ width: 200, height: 'auto', minHeight: 80, border: '1px solid black', ...style }}>
            {/* Target Handles */}
            {handles
                .filter((handle) => handle.type === 'target')
                .map((handle) => (
                    <Handle
                        key={handle.id}
                        type="target"
                        position={handle.position || Position.Left}
                        id={handle.id}
                        style={handle.style}
                    />
                ))}

            <div>
                <span>{label}</span>
            </div>
            <div>
                {children}
            </div>

            {handles
                .filter((handle) => handle.type === 'source')
                .map((handle) => (
                    <Handle
                        key={handle.id}
                        type="source"
                        position={handle.position || Position.Right}
                        id={handle.id}
                        style={handle.style}
                    />
                ))}
        </div>
    );
};
