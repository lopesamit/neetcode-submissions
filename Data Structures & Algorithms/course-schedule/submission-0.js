class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {

        const indegree = new Array(numCourses).fill(0);
        const adjList = new Array(numCourses).fill(0).map(a => []);

        for (let [src, dst] of prerequisites) {
            indegree[dst]++
            adjList[src].push(dst)
        }

        let q = new Queue();
        for (let i = 0; i < numCourses; i++) {
            if (indegree[i] === 0) {
                q.push(i);
            }
        }

        let finish = 0;
        while (!q.isEmpty()) {
            let node = q.pop();
            finish++;
            for (let item of adjList[node]) {
                indegree[item]--;
                if (indegree[item] === 0) {
                    q.push(item)
                }
            }
        }

        return finish === numCourses
        
    }
}
