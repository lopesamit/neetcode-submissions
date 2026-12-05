class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {

        // const dfs = (step) => {
        //     if (step >= n) return 0;
        //     return 1 + dfs(step + 1)
        // }
        // return dfs()

        if (n === 0) return 0;
        if (n === 1) return 1;

        let firstStep = 1;
        let secondStep = 2;

        for (let i = 2; i < n; i++) {
            let temp = firstStep + secondStep;
            firstStep = secondStep;
            secondStep = temp
        }


        return secondStep;

    }
}
