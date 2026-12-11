class Solution {
    subsets(nums) {
        const result = [];
        const subset = [];

        const backtrack = (index) => {
            if (index >= nums.length) {
                result.push([...subset])
                return;
            }
            subset.push(nums[index])
            backtrack(index + 1);
            subset.pop();
            backtrack(index + 1)
        }

        backtrack(0)
        return result;
    }

    
}