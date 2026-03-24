// Graph Class
class Graph {
  constructor(isDirected = false) {
    this.adjacencyList = {};
    this.isDirected = isDirected;
  }

  // Add vertex
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  // Add edge
  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);

    this.adjacencyList[v1].push(v2);

    if (!this.isDirected) {
      this.adjacencyList[v2].push(v1);
    }
  }

  // Remove edge
  removeEdge(v1, v2) {
    this.adjacencyList[v1] = this.adjacencyList[v1].filter(
      (v) => v !== v2
    );

    if (!this.isDirected) {
      this.adjacencyList[v2] = this.adjacencyList[v2].filter(
        (v) => v !== v1
      );
    }
  }

  // Check edge
  hasEdge(v1, v2) {
    return this.adjacencyList[v1]?.includes(v2);
  }

  // Print graph
  printGraph() {
    for (let vertex in this.adjacencyList) {
      console.log(`${vertex} -> ${this.adjacencyList[vertex].join(", ")}`);
    }
  }

  // DFS (Depth First Search)
  dfs(start) {
    const visited = new Set();
    const result = [];

    const traverse = (vertex) => {
      if (!vertex) return;

      visited.add(vertex);
      result.push(vertex);

      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          traverse(neighbor);
        }
      }
    };

    traverse(start);
    console.log("DFS:", result.join(" -> "));
  }

  // BFS (Breadth First Search)
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    const result = [];

    visited.add(start);

    while (queue.length) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log("BFS:", result.join(" -> "));
  }
}


// ================= TESTING =================

const graph = new Graph(false); // false = undirected

// Add edges
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");

// Print graph
console.log("Graph:");
graph.printGraph();

// Check edge
console.log("Has edge A-B:", graph.hasEdge("A", "B"));

// Remove edge
graph.removeEdge("A", "C");

console.log("\nAfter removing edge A-C:");
graph.printGraph();

// Traversals
console.log("\nTraversals:");
graph.dfs("A");
graph.bfs("A");