class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        if (nums.length < 2) return nums
        const thresold = Math.floor(nums.length / 3);
        console.log({thresold})

        const map = new Map();
        const res = [];
        for (let num of nums) {
            if (map.has(num)) {
                map.set(num, map.get(num) + 1)

                
            } else {
                map.set(num, 1)
            }
            console.log(num, " ", map.get(num))
            if (map.get(num) > thresold) {
                res.push(num)
            }
        }

        console.log({res})
        return Array.from(new Set(res))

    }
}
