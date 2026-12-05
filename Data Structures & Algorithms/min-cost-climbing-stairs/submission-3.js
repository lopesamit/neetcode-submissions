class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {

        const cache = new Int32Array(cost.length).fill(-1);
        const dfs = (currentStep) => {

            if (currentStep >= cost.length) {
                return 0;
            }
            if (cache[currentStep] !== -1) {
                return cache[currentStep]
            }

            cache[currentStep] = cost[currentStep] + Math.min(dfs(currentStep + 1), dfs(currentStep + 2))

            return cache[currentStep]
        }
        return Math.min(dfs(0), dfs(1))
    }
}
