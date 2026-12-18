class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        const memo = {}
        const dfs = (i, j) => {
            if (i === m - 1 && j === n - 1) {
                return 1;
            }
            const key = `${i}-${j}`

            if (memo[key]) {
                return memo[key]
            }
            if (i > m || j > n) {
                return 0;
            }
            
            return memo[key] = dfs(i + 1, j) + dfs(i, j + 1)
        }
        return dfs(0,0)
    }
}
