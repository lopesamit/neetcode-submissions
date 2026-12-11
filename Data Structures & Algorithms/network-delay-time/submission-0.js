class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times, n, k) {
        const graph = new Array(n + 1).fill(0).map(a => []);

        for (let [from, to, time] of times) {
            graph[from].push({to, time})
        }

        const minHeap = new MinPriorityQueue((entry) => entry.time);
        minHeap.enqueue({time: 0, node: k})

        const visited = new Set();
        let maxTime = 0;

        while (!minHeap.isEmpty()) {
            const {time, node} = minHeap.dequeue();

            if (visited.has(node)) continue;
            visited.add(node)
            maxTime = time;

            for (let {to, time: travelTime} of graph[node]) {
                if (!visited.has(to)) {
                    minHeap.enqueue({time: time + travelTime, node: to})
                }
            }
        }

        return visited.size === n ? maxTime : -1
    }
}
