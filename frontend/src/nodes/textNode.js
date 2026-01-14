import { useState, useMemo, useRef, useEffect } from "react";
import { BaseNode } from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || "");
  const textareaRef = useRef(null);

  // 🔹 Extract {{variables}} from text
  const variables = useMemo(() => {
    const matches = text.match(/{{\s*([a-zA-Z_$][\w$]*)\s*}}/g) || [];
    return [...new Set(matches.map(v => v.replace(/[{}]/g, "").trim()))];
  }, [text]);

  // 🔹 Auto-resize textarea height based on content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto"; // reset height
      textarea.style.height = textarea.scrollHeight + "px"; // set new height
    }
  }, [text]);

  return (
    <BaseNode
      title="Text"
      inputs={variables}
      outputs={[`${id}-out`]}
    >
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text here... Use {{variable}}"
        style={{
          width: "100%",
          minHeight: "40px",
          resize: "none",
          overflow: "hidden",
          border: "2px solid #2563EB",
          borderRadius: 6,
          padding: "6px 8px",
          textAlign: "center",
          fontSize: "14px",
          outline: "none",
          boxSizing: "border-box",
        }}
      />
    </BaseNode>
  );
};
