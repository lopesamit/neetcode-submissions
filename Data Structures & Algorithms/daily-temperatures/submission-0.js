class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const res = new Array(temperatures.length).fill(0)
        const stack = []; // pair [temp, index]

        for (let i = 0; i < temperatures.length; i++) {
            const currTemp = temperatures[i];

            while (stack.length > 0 && currTemp > stack[stack.length - 1][0]) {
                const [_, stackIndex] = stack.pop();
                res[stackIndex] = i - stackIndex
            }
            stack.push([temperatures[i], i])
        }

        return res;
    }
}
