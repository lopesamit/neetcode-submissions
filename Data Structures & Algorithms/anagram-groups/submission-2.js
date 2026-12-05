class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    

    groupAnagrams(strs) {
      const groupedAnagrams = {}

      for (let item of strs) {
        const sorted = item.split('').sort().join('');
        if (!groupedAnagrams[sorted]) {
            groupedAnagrams[sorted] = []
        }
        
        groupedAnagrams[sorted].push(item)
        
      }

      return Array.from(Object.values(groupedAnagrams))
    }
}
