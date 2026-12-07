class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */

    characterReplacement(s, k) {
        let left = 0;
        let charCount = new Map();
        let maxFreq = 0;
        let maxLen = 0
        for (let right = 0; right < s.length; right++) {
            const rightChar = s[right];
            const newCount = (charCount.get(rightChar) || 0) + 1;
            charCount.set(rightChar, newCount);

            const window = right - left + 1;
            maxFreq = Math.max(maxFreq, newCount);


            const replacementNeeded = window - maxFreq;

            if (replacementNeeded > k) {
                const leftChar = s[left];
                charCount.set(leftChar, charCount.get(leftChar) - 1);
                left++
            }
            maxLen = Math.max(maxLen, right - left + 1)
        }

        return maxLen;
    }
}
