class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const s1map = new Map();
        for (let item of s1) {
            s1map.set(item, (s1map.get(item) || 0) + 1)
        }
        let left = 0;
        const s2map = new Map()
        for (let right = 0; right < s2.length; right++) {
            let rightChar = s2[right];
            s2map.set(rightChar, (s2map.get(rightChar) || 0) + 1)

            if (right - left + 1 > s1.length) {
                let leftChar = s2[left];
                s2map.set(leftChar, s2map.get(leftChar) - 1);

                if (s2map.get(leftChar) === 0) {
                    s2map.delete(leftChar)
                }
                left++
            }

            if (this.mapsMatched(s1map, s2map)) {
                return true;
            }

        }
        return false;
        
    }

    mapsMatched(map1, map2) {
        if (map1.size !== map2.size) return false;
        for(let [char, count] of map1) {
            if (map2.get(char) !== count) {
                return false;
            }
        }
        return true;
    }
}
