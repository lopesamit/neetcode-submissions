class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    rob(nums) {
        const n = nums.length;
        if (n === 1) return nums[0];

        const memo = Array.from({ length: n }, () => Array(2).fill(-1));

        const dfs = (index, flag) => {
            if (index >= n || (flag && index === n - 1)) {
                return 0;
            }

            if (memo[index][flag] !== -1) return memo[index][flag];

            memo[index][flag] = Math.max(dfs(index + 1, flag), nums[index] + dfs(index + 2, flag | (index === 0)))
            return memo[index][flag]
        }
        return Math.max(dfs(0, 1), dfs(1, 0))
    }
}
