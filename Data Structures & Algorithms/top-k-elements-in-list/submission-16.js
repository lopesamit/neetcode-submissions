class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = {};

        const freq = new Array(nums.length + 1).fill(null).map(a => []);

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];
            count[num] = (count[num] || 0) + 1;
        }

        for (let item in count) {
            freq[count[item]].push(item)
        }

        const result = [];
        for (let i = freq.length - 1; i > 0; i--) {
            const item = freq[i];
            if (!item.length) continue;
            for (let innerItem of item) {
                result.push(innerItem)
                if (result.length === k) {
                    return result;
                }
            }
        }

    }
}
