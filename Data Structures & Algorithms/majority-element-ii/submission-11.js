class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        if (nums.length < 2) return nums
        const thresold = Math.floor(nums.length / 3);

        const map = new Map();
        const res = [];
        for (let num of nums) {
            if (map.has(num)) {
                map.set(num, map.get(num) + 1)
            } else {
                map.set(num, 1)
            }
            if (map.get(num) > thresold) {
                res.push(num)
            }
        }

        return Array.from(new Set(res))

    }
}
