
import java.util.*;

public class DirectedGraph {
    private int V;
    private ArrayList<Integer>[] adj;

    


    public DirectedGraph(int V) {
        this.V = V;
        adj = new ArrayList[V];
        for (int i = 0; i < V; i++) {
            adj[i] = new ArrayList<>();
        }
    }

    // Add a directed edge from u to v (u -> v)
    public void addEdge(int u, int v) {
        adj[u].add(v); // Only add v to u's list
    }

    public void printGraph() {
        for (int i = 0; i < V; i++) {
            System.out.print(i + " -> ");
            for (Integer neighbor : adj[i]) {
                System.out.print(neighbor + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        DirectedGraph g = new DirectedGraph(4);
        g.addEdge(0, 1);
        g.addEdge(0, 2);
        g.addEdge(1, 2);
        g.addEdge(2, 0); // Backwards edge
        g.addEdge(2, 3);
        
        g.printGraph();
    }
}
