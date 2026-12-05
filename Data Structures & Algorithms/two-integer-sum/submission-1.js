class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numsMap = new Map();
        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];
            numsMap.set(target - num, i)
        }

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];
            if (numsMap.has(num) && numsMap.get(num) !== i) {
                return [numsMap.get(num), i]
            }
        }
        
    }
}
