class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const memo = {}

        const dfs = (day, isHolding) => {
            if (day === prices.length) {
                return 0;
            }
            const key = `${day}-${isHolding}`;
            if (memo[key]) {
                return memo[key];
            }

            if (isHolding) {
                const sellToday = prices[day] + dfs(day + 1, false);
                const holdToday = dfs(day + 1, true)
                memo[key] = Math.max(sellToday, holdToday);
                return memo[key]
            } {
                const buyToday = -prices[day] + dfs(day + 1, true);
                const skipToday = dfs(day + 1, false)
                memo[key] = Math.max(buyToday, skipToday)
                return memo[key] 
            }
        }
        return dfs(0, false)
    }
}
