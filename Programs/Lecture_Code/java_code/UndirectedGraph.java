import java.util.*;

public class UndirectedGraph {
    private int vertices;
    private ArrayList<ArrayList<Integer>> adjList;
    // int[][]

    public UndirectedGraph(int vertices) {
        this.vertices = vertices;
        adjList = new ArrayList<>(vertices);
        for (int i = 0; i < vertices; i++) {
            adjList.add(new ArrayList<>());
        }
    }

    // Key for Undirected: Add edge to both adjacency lists
    public void addEdge(int source, int destination) {
        adjList.get(source).add(destination);
        adjList.get(destination).add(source);
    }

    public void printGraph() {
        for (int i = 0; i < vertices; i++) {
            System.out.print("Vertex " + i + ": ");
            for (Integer neighbor : adjList.get(i)) {
                System.out.print(neighbor + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        UndirectedGraph g = new UndirectedGraph(5);
        g.addEdge(1, 0);
        g.addEdge(0, 4);
        g.addEdge(1, 2);
        g.addEdge(1, 3);
        g.addEdge(2, 3);
        g.addEdge(3, 4);
        g.printGraph();
    }
}


// G = (V,E)



// import java.util.ArrayList;

// public class DirectedGraph {
//     public static void main(String[] args) {

//         int vertices = 4;

//         // Create graph
//         ArrayList<ArrayList<Integer>> graph = new ArrayList<>();

//         // Initialize
//         for (int i = 0; i < vertices; i++) {
//             graph.add(new ArrayList<>());
//         }

//         // Add directed edges
//         graph.get(0).add(1); // 0 → 1
//         graph.get(0).add(2); // 0 → 2
//         graph.get(1).add(3); // 1 → 3
//         graph.get(2).add(3); // 2 → 3

//         // Print graph
//         for (int i = 0; i < graph.size(); i++) {
//             System.out.print(i + " -> ");
//             for (int neighbor : graph.get(i)) {
//                 System.out.print(neighbor + " ");
//             }
//             System.out.println();
//         }
//     }
// }