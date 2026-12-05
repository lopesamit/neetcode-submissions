class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const indegree = new Array(numCourses).fill(0);
        const adj = new Array(numCourses).fill(0).map(a => []);

        for(let [src, dst] of prerequisites) {
            indegree[dst]++;
            adj[src].push(dst)
        }

        let q = new Queue();
        console.log({adj, indegree})
        for (let i = 0; i < numCourses; i++) {
            if (indegree[i] === 0) {
                q.push(i);
            }
        }

        let finish = 0;
        const res = []
        while(!q.isEmpty()) {
            let node = q.pop();
            finish++;
            res.push(node)
            const preReq = adj[node];
            for (let item of preReq) {
                indegree[item]--;
                if (indegree[item] === 0) {
                    q.push(item);
                }
            }
        }
        console.log({finish})
        if (finish === numCourses) {
            return res.reverse();
        }

        return [];
    }
}
