class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a,b) => a - b);
        let res = [];
        console.log({nums})
        const resCache = {}

        for (let i = 0; i < nums.length; i++) {
            let firstNum = nums[i];

            if (firstNum > 0) break;

            let left = i + 1;
            let right = nums.length - 1;

            // console.log({left, right})

            while (left < right) {

                let secondNum = nums[left];
                let thirdNum = nums[right];

                const threeSum = firstNum + secondNum + thirdNum;

                // console.log({firstNum, secondNum, thirdNum, threeSum})
                const triplet = `${firstNum}-${secondNum}-${thirdNum}`

                if (threeSum === 0 && !resCache[triplet]) {
                    res.push([firstNum, secondNum, thirdNum])
                    resCache[triplet] = true;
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
