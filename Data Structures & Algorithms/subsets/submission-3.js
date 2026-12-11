class Solution {
    subsets(nums) {
        const result = [];
        const subset = []
        this.backtrack(nums, result, subset, 0)
        return result;
    }

    backtrack(nums, result, subset, index) {
        if (index >= nums.length) {
            result.push([...subset])
            return;
        }
        subset.push(nums[index])
        this.backtrack(nums, result, subset, index + 1);
        subset.pop();
        this.backtrack(nums, result, subset, index + 1)
    }
}