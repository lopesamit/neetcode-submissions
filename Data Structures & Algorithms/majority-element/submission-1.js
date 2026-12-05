class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        const numsMap = new Map();
        let res = 0;
        let maxCount = 0

        for (let item of nums) {
            numsMap.set(item, (numsMap.get(item) || 0) + 1);
            if (maxCount < numsMap.get(item)) {
                res = item;
                maxCount = numsMap.get(item)
            }
        }
        return res
    }
}
