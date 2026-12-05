class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */

    // [1,2,3,0,0,0] [2,5,6]
    // m = 2, n = 0
    // [1,2,2,3,5,6] 



    /**
     * we have m and n,
     * will do reverse sort,
     * if nums1[m] > nums2[n]
     * put nums1[m + n] 
     */ 

    merge(nums1, m, nums2, n) {
        let mIndex = m - 1;
        let nIndex = n - 1;
        let nums1Len = nums1.length
        
        while(nums1Len) {
            if (nIndex < 0 ) {
                break;
            }
            if (nums1[mIndex] > nums2[nIndex]) {
                nums1[mIndex + nIndex + 1] = nums1[mIndex]
                mIndex--
            } else {
                nums1[mIndex + nIndex + 1] = nums2[nIndex]
                nIndex--
            }
            nums1Len--
        }
    }
}
