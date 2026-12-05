class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums) {
        const numSet = new Set(nums)
        let missing = 1;
        for (let i = 0; i < nums.length; i++) {
            for (let j = i; j < nums.length; j++) {
                if (numSet.has(missing)) {
                    missing++
                    continue;
                } else {
                    return missing;
                }
            }
        }
        return missing;
    }
}
