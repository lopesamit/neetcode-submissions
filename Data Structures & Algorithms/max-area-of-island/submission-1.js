class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        const directions = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0]
        ]

        const rowLen = grid.length;
        const colLen = grid[0].length;

        let maxArea = 0;

        const dfs = (row, col) => {
            if (row >= rowLen || col >= colLen || row < 0 || col < 0 || grid[row][col] === 0) {
                return 0
            }
            grid[row][col] = 0;

            let area = 1;

            for (let [dRow, dCol] of directions) {
                const newRow = dRow + row;
                const newCol = dCol + col;
                area = area + dfs(newRow, newCol)
            }

            return area;

        }

        for (let i = 0; i < rowLen; i++) {
            for (let j = 0; j < colLen; j++) {
                maxArea = Math.max(maxArea, dfs(i, j));
            }
        }

        return maxArea;
    }
}
