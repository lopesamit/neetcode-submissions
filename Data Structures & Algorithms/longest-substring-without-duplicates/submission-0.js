class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let left = 0, max = 0;
        let charSet = new Set();
        for (let right = 0; right < s.length; right++) {

            while(charSet.has(s[right])) {
                charSet.delete(s[left]);
                left++;
            }
            charSet.add(s[right]);
            max = Math.max(max, right - left + 1)

        }
        return max;
    }
}
