class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        const cache = {}

        const dfs = (step) => {
            if (step >= n) return step === n;
            if (cache[step]) return cache[step]
            return cache[step] = dfs(step + 1) + dfs(step + 2)
        }
        return dfs(0)

    }
}
