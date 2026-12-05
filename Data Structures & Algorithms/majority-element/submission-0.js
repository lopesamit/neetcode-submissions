class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        const numsMap = new Map();
        const res = [];

        for (let item of nums) {
            if (numsMap.has(item)) {
                numsMap.set(item, numsMap.get(item) + 1)
                res.push(item)
            } else {
                numsMap.set(item, 1)
            }
        }
        let max = [nums[0], 1]
        for (let item of numsMap.entries()) {
           if (max[1] < item[1]) {
            max = item
           }
        }
        return max[0]
    }
}
