class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
            const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];
        let maxArea = 0;

        const ROWS = grid.length;
        const COLS = grid[0].length;

        const  dfs = (i, j) => {
            if (i < 0 || j < 0 || i >= ROWS || j >= COLS || grid[i][j] === 0) {
                return 0;
            }

            grid[i][j] = 0;
            let area = 1;
            for (let [row1, col1] of directions) {
                const newRow = i + row1;
                const newCol = j + col1;
                area = area + dfs(newRow, newCol)
            }
            return area;
            
        }

        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                if (grid[i][j] === 1) {
                    maxArea = Math.max(maxArea, dfs(i, j))
                }
            }
        }

        

        return maxArea;
    }
}
