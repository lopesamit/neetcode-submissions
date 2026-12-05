class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length != t.length) {
            return false;
        }

        const sMap = new Map()
        const tMap = new Map()
        for (let char of s) {
            if (sMap.has(char)) {
                const existing = sMap.get(char);
                sMap.set(char, existing + 1);
            } else {
                sMap.set(char, 1)
            }
        }

        for (let char of t) {
            if (!sMap.has(char)) {
                return false;
            } else {
                const existing = sMap.get(char);
                sMap.set(char, existing - 1);
            }
        }

        const remaining = Array.from(sMap).find(a => a[1] > 0)
        if (remaining) {
            return false;
        }

        return true;

    }
}
