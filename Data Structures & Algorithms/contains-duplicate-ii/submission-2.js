class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        let cache = new Map()

        for (let i = 0; i < nums.length; i++) {
            if (!cache.has(nums[i])) {
                cache.set(nums[i], i)
            } else {
                const indexOfStored = cache.get(nums[i]);
                console.log({indexOfStored}, " ", nums[i])
                if ((i - indexOfStored) <= k) {
                    return true
                } else {
                    cache.set(nums[i], i)
                }
            }
        }
        return false
    }
}
