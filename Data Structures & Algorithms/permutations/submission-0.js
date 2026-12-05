class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const result = [];
        const current = [];
        const used = []

        this.backtrack(nums, result, current, used);
        return result;
    }

    backtrack(nums, result, current, used) {
        if (current.length === nums.length) {
            result.push([...current])
            return;
        }
        
        for (let i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            current.push(nums[i])

            this.backtrack(nums, result, current, used);
            
            current.pop();
            used[i] = false;
        }
    }

}
