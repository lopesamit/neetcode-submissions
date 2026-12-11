class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const cache = {}
        const dfs = (i) => {
            if (i >= nums.length) return 0;
            if (cache[i]) return cache[i]
            return cache[i] = Math.max(dfs(i + 1), nums[i] + dfs(i + 2))
        }

        return dfs(0)
    }
}
