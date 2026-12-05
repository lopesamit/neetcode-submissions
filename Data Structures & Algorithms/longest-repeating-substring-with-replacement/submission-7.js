class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */

    characterReplacement(s, k) {
        let left  = 0;
        let maxFreq = 0;
        let maxLen = 0;
        let charCount = new Map();

        for (let right = 0; right < s.length; right++) {
            const rightChar = s[right];
            const newCount = (charCount.get(rightChar) || 0) + 1;
            charCount.set(rightChar, newCount);

            maxFreq = Math.max(maxFreq, newCount);

            const windowLength = right - left + 1;
            const replacementNeeded = windowLength - maxFreq;

            if (replacementNeeded > k) {
                const leftChar = s[left];
                charCount.set(leftChar, charCount.get(leftChar) - 1);
                left++;
            }

            maxLen = Math.max(maxLen, right - left + 1)
        }

        return maxLen;

    }
}
