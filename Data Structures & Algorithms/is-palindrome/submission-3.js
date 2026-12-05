class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const justS = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
        let pointer1 = 0;
        let pointer2 = justS.length - 1;
        while (pointer1 < pointer2) {
            if (justS[pointer1] !== justS[pointer2]) {
                return false;
            }
            pointer1++;
            pointer2--;
        }
        return true
    }
}
