import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children,
  width = 220,
  height = "auto"
}) => {
  return (
    <div style={{
     height: 100,
     width: 200,
      padding: 10,
      borderRadius: 8,
      border: "2px solid blue",
      background: "#fff",
      boxShadow: "10px 10px 10px rgba(56, 14, 103, 0.1)", 
      textAlign: 'center',
      color: 'blue',
      fontSize: 20
    }}>
      <strong>{title}</strong>

      {inputs.map((id, index) => (
        <Handle
          key={id}
          type="target"
          position={Position.Left}
          id={id}
          style={{ top: 40 + index * 20 }}
        />
      ))}

      <div style={{ marginTop: 10 }}>
        {children}
      </div>

      {outputs.map((id, index) => (
        <Handle
          key={id}
          type="source"
          position={Position.Right}
          id={id}
          style={{ top: 40 + index * 20 }}
        />
      ))}
    </div>
  );
};
