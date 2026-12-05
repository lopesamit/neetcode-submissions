class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {

        let start = 0;
        let end = nums.length - 1;
        while (start <= end) {
            let mid = Math.floor((start + end) / 2)

            console.log({start, end, mid})
            if (nums[mid] === target) {
                return mid;
            } else {
                if (nums[mid] < target) {
                    console.log("nums[mid] < target", nums[mid])
                    start = mid + 1;
                } else {
                    console.log("nums[mid] > target", nums[mid])
                    end = mid - 1;
                }
            }
        }

        return -1;

    }
}
