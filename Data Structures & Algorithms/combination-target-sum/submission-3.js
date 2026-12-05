class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        const result = [];
        const cur = [];
        this.backtrack(nums, result, cur, target, 0)
        return result;
    }

    backtrack(nums, result, cur, target, index) {
        if(target === 0) {
            result.push([...cur])
        } else if (target < 0 || index >= nums.length) {
            return
        } else {
            cur.push(nums[index]);
            this.backtrack(nums, result, cur, target - nums[index], index);
            cur.pop()
            this.backtrack(nums, result, cur, target, index + 1);
        }
        
    }
}
