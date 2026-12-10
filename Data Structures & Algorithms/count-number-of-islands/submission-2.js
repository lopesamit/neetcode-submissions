class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */



    numIslands(grid) {

        const directions = [
            [1, 0],
            [0, 1],
            [-1, 0],
            [0, -1]
        ];
        let islands = 0;

        const ROWS = grid.length;
        const COLS = grid[0].length;

        const  dfs = (i, j) => {
            if (i >= 0 && j >= 0 && i < ROWS && j < COLS && grid[i][j] !== "0") {
                grid[i][j] = "0";
                for (let [row1, col1] of directions) {
                    const newRow = i + row1;
                    const newCol = j + col1;
                    dfs(newRow, newCol)
                }
            }
        }

        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                if (grid[i][j] === "1") {
                    dfs(i, j);
                    islands++;
                }
            }
        }

        

        return islands;
    }
}

    
