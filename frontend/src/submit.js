export const submitPipeline = async (nodes, edges) => {
    try {
        const res = await fetch("http://127.0.0.1:8000/pipelines/parse", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ nodes, edges }),
        });

        if (!res.ok) {
            throw new Error("Request failed");
        }

        const data = await res.json();

        alert(
            `Nodes: ${data.num_nodes}
Edges: ${data.num_edges}
Is DAG: ${data.is_dag}`
        );
    } catch (err) {
        console.error(err);
        alert("Backend not reachable");
    }
};
