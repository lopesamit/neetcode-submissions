class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        const indegree = new Array(numCourses).fill(0);
        const adj = new Array(numCourses).fill(0).map(a => []);

        for (let [src, dst] of prerequisites) {
            indegree[dst]++;
            adj[src].push(dst);
        }

        let q = new Queue()

        for (let i = 0; i < numCourses; i++) {
            if (indegree[i] === 0) {
                q.push(i)
            }
        }

        let finish = 0;
        while (!q.isEmpty()) {
            let node = q.pop();

            finish++;
            for (let item of adj[node]) {
                indegree[item]--;
                if (indegree[item] === 0) {
                    q.push(item)
                }
            }
        }
        return numCourses === finish
    }
}
