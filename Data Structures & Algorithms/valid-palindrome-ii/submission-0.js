class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    validPalindrome(s) {
        let p1 = 0;
        let p2 = s.length - 1;
        while (p1 < p2) {
            if (s[p1] !== s[p2] ) {
                return this.isPalindrome(s, p1 + 1, p2) || 
                this.isPalindrome(s, p1, p2 - 1)
            }
            p1++;
            p2--
        }
        return true;

    }

    isPalindrome(s, p1, p2) {
        while (p1 < p2) {
            if (s[p1] !== s[p2]) return false;
            p1++;
            p2--;
        }
        return true;
    }
}
