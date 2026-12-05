class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums, k) {
        let res = 0;
        let prefixSum = new Array(nums.length).fill(0);
        prefixSum[0] = nums[0]
        for (let i = 1; i < nums.length; i++) {
            prefixSum[i] = prefixSum[i - 1] + nums[i]
        }

        const seenCounts = new Map()
        seenCounts.set(0, 1)
        for (let i = 0; i < nums.length; i++) {
            const currSum = prefixSum[i];
            const earlierNeededSum = currSum - k;

            if (seenCounts.get(earlierNeededSum)) {
                res += seenCounts.get(earlierNeededSum)
            }

            seenCounts.set(currSum, (seenCounts.get(currSum) || 0) + 1)
            
        }
        return res;
    }
}
