class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        const result = [];
        const subset = [];
        candidates.sort((a, b) => a - b)
        this.backtrack(candidates, result, target, subset, 0)
        return result
    }

    backtrack(candidates, result, target, subset, index) {
        if (target === 0) {
            result.push([...subset]);
            return;
        }
        if (target < 0 || index >= candidates.length) {
            return
        }
        
        subset.push(candidates[index])
        this.backtrack(candidates, result, target - candidates[index], subset, index + 1)
        subset.pop();

        while (index + 1 < candidates.length && candidates[index] === candidates[index + 1]){
            index++
        }
        this.backtrack(candidates, result, target, subset, index + 1)
    }
}
