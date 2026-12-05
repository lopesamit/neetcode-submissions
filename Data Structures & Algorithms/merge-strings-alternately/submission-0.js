class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1, word2) {
        let maxLen = Math.max(word1.length, word2.length);
        let p = 0;
        let res = ""
        while (p < maxLen) {
            let word1char = word1.charAt(p)
            let word2char = word2.charAt(p)
            console.log({word1char, word2char})
            res = res + word1char + word2char 
            p++;
        }
        return res
    }
}
