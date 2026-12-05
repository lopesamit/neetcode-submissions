class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums, k) {
        let currSum = 0;
        let count = 0;
        const seenMap = new Map()
        seenMap.set(0, 1)

        for (let i = 0; i < nums.length; i++) {
            currSum += nums[i]

            const targetNeeded = currSum - k;
            if (seenMap.has(targetNeeded)) {
                count += seenMap.get(targetNeeded)
            }

            const currMap = seenMap.get(currSum) || 0
            seenMap.set(currSum, currMap + 1)

        }



        return count;

    }
}
