class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        
        let res = 0;        
        const cache = new Set(nums)

        for (let currentNum of nums) {
            let count = 0;
            if (cache.has(currentNum - 1)) continue;

            while (cache.has(currentNum)) {
                count++;
                currentNum++;
            }
            res = Math.max(res, count)
        }

        return res;

    }
}
