class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const memo = new Map()

        const dfs = (day, isHolding) => {
            if (day === prices.length) {
                return 0;
            }
            const key = `${day}-${isHolding}`;
            if (memo.has(key)) {
                return memo.get(key);
            }
            let maxProfit = 0
            if (isHolding) {
                const sellToday = prices[day] + dfs(day + 1, false);
                const holdToday = dfs(day + 1, true)
                maxProfit = Math.max(sellToday, holdToday);
            } else {
                const buyToday = -prices[day] + dfs(day + 1, true);
                const skipToday = dfs(day + 1, false)
                maxProfit = Math.max(buyToday, skipToday)
            }
            memo.set(key, maxProfit);
            return maxProfit
        }
        return dfs(0, false)
    }
}
