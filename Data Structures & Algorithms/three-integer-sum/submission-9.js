class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a,b) => a - b);
        let res = [];

        for (let i = 0; i < nums.length; i++) {
            let firstNum = nums[i];
            let prevNum = nums[i - 1] 

            if (i > 0 && firstNum === prevNum) continue;

            let left = i + 1;
            let right = nums.length - 1;

            while (left < right) {

                let secondNum = nums[left];
                let thirdNum = nums[right];

                if (left > i + 1 && secondNum === nums[left - 1]) {
                    left++;
                    continue;
                }

                const threeSum = firstNum + secondNum + thirdNum;

                if (threeSum === 0) {
                    res.push([firstNum, secondNum, thirdNum])
                    left++;
                    right--;
                } else if (threeSum > 0) {
                    right--;
                } else {
                    left++;
                }
            }
        }

        return res;
    }
}
