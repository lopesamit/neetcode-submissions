class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const justS = s.replace(/[^a-zA-Z0-9]/g, '')
        const lowerCaseJustS = justS.toLowerCase();
        const reversed = lowerCaseJustS.split('').reverse().join('');
        return lowerCaseJustS === reversed
    }
}
