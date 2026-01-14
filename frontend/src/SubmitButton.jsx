import { useStore } from "./store";
import { submitPipeline } from "./submit";

export function SubmitButton() {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    await submitPipeline(nodes, edges);
  };

  return (
    <button
      onClick={handleSubmit}
      style={{
        padding: "10px 16px",
        backgroundColor: "blue",
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        margin: 'auto',
        fontSize: 20,
        display: "flex",
        justifyContent: 'center',
        alignItems: "center"
      }}
    >
      Submit
    </button>
  );
}
