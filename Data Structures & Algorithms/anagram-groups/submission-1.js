class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    areAnagram(str1, str2) {
        return str1.split('').sort().join() === str2.split('').sort().join()
    }

    groupAnagrams(strs) {
        const result = [];
        const added = new Set();
        for (let i = 0; i < strs.length; i++) {
            const str = strs[i]
            const pair = [str]
            if (added.has(i)) continue;

            for (let j = i + 1; j < strs.length; j++) {
                if (added.has(j)) continue;
                const nextStr = strs[j]
                if (this.areAnagram(str, nextStr)) {
                    added.add(j)
                    pair.push(nextStr)
                }
            }
            result.push(pair)
        }

        return result;
    }

    
}
