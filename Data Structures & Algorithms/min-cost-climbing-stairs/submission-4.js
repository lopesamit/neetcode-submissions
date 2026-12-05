class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {

        const cache = {}
        const dfs = (currentStep) => {

            if (currentStep >= cost.length) {
                return 0;
            }
            if (cache[currentStep]) {
                return cache[currentStep]
            }

            cache[currentStep] = cost[currentStep] + Math.min(dfs(currentStep + 1), dfs(currentStep + 2))

            return cache[currentStep]
        }
        return Math.min(dfs(0), dfs(1))
    }
}
