class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        let rows = grid.length;
        let cols = grid[0].length;
        let INF = 2147483647;

        const directions = [
            [0, 1],
            [0, -1],
            [-1, 0],
            [1, 0]
        ];
        
        const queue = [];


        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (grid[i][j] === 0) {
                    queue.push([i,j])
                }
            }
        }

        let head = 0;

        while (head < queue.length) {
            const [poppedRow, poppedCol] = queue[head++];

            for (let [extraRow, extraCol] of directions) {
                const newRow = extraRow + poppedRow;
                const newCol = extraCol + poppedCol;

                if (newRow < rows && newCol < cols && newRow >= 0 && newCol >= 0) {
                    if (grid[newRow][newCol] === INF) {
                        grid[newRow][newCol] = grid[poppedRow][poppedCol] + 1;
                        queue.push([newRow, newCol])
                    }
                }
            }
        }
    }


}
