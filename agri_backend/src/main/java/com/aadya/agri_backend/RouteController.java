package com.aadya.agri_backend;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class RouteController {

    static class Edge {
        String to;
        int weight;

        Edge(String to, int weight) {
            this.to = to;
            this.weight = weight;
        }
    }

    // Graph
    private static final Map<String, List<Edge>> graph = new HashMap<>();

    static {
        graph.put("Farmer", Arrays.asList(
                new Edge("Warehouse", 5),
                new Edge("Market", 15)
        ));

        graph.put("Warehouse", Arrays.asList(
                new Edge("Market", 7)
        ));

        graph.put("Market", new ArrayList<>());
    }

    @GetMapping("/shortest-route")
    public Map<String, Object> getRoute(
            @RequestParam String src,
            @RequestParam String dest) {

        Map<String, Object> result = dijkstra(src, dest);
        return result;
    }

    private Map<String, Object> dijkstra(String src, String dest) {
        Map<String, Integer> dist = new HashMap<>();
        Map<String, String> parent = new HashMap<>();
        PriorityQueue<String> pq = new PriorityQueue<>(Comparator.comparingInt(dist::get));

        for (String node : graph.keySet()) {
            dist.put(node, Integer.MAX_VALUE);
        }

        dist.put(src, 0);
        pq.add(src);

        while (!pq.isEmpty()) {
            String current = pq.poll();

            for (Edge edge : graph.getOrDefault(current, new ArrayList<>())) {
                int newDist = dist.get(current) + edge.weight;

                if (newDist < dist.get(edge.to)) {
                    dist.put(edge.to, newDist);
                    parent.put(edge.to, current);
                    pq.add(edge.to);
                }
            }
        }

        // Build path
        List<String> path = new ArrayList<>();
        String curr = dest;

        while (curr != null) {
            path.add(curr);
            curr = parent.get(curr);
        }

        Collections.reverse(path);

        Map<String, Object> response = new HashMap<>();
        response.put("path", path);
        response.put("cost", dist.get(dest));

        return response;
    }
}