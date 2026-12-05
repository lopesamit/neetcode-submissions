class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const cache = {};

        for(let item of nums){
            if (cache[item]) {
                return true;
            } else {
                cache[item] = true
            }
        }
        return false
    }
}
