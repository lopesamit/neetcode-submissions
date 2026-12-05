class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let longestPre = ""
        for (let i = 0; i < strs[0].length; i++) {
            const char = strs[0][i];
            for (let j = 0; j < strs.length; j++) {
                const compareChar = strs[j].charAt(i)
                console.log({char, compareChar})
                if (char !== compareChar) {
                    return longestPre;
                }
            }
            longestPre += char;
        }
        return longestPre;
    }
}
