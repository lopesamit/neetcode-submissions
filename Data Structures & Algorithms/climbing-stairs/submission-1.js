class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        
        const cache = {}

        const dfs = (currentStep) => {
            if (currentStep === n ) return 1;
            if (currentStep > n) return 0;

            if (cache[currentStep]) {
                return cache[currentStep]
            }

            cache[currentStep] = dfs(currentStep + 1) + dfs(currentStep + 2)

            return cache[currentStep]
        }

        return dfs(0)

    }
}
