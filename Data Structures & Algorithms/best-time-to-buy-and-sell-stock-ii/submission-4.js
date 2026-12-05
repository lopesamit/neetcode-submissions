class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const cache = {}
        const dfs = (day, isHolding) => {
            if (day === prices.length) {
                return 0
            }
            const key = `${day}-${isHolding}`
            if (cache[key]) return cache[key]
            let profit = 0
            if (isHolding) {
                const sellToday = prices[day] + dfs(day + 1, false);
                const skipToday = dfs(day + 1, true)
                profit = profit + Math.max(sellToday, skipToday)
            } else {
                const buyToday = -prices[day] + dfs(day + 1, true);
                const skipToday = dfs(day + 1, false)
                profit = profit + Math.max(buyToday, skipToday)
            }
            cache[key] = profit;
            return profit;
        }
        return dfs(0, false)
    }
}
