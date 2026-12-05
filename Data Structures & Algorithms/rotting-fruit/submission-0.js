class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */

    orangesRotting(grid) {
        const rowLen = grid.length;
        const colLen = grid[0].length;

        const directions = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0],
        ];


        const queue = [];
        let freshOrange = 0

        for (let i = 0; i < rowLen; i++) {
            for (let j = 0; j < colLen; j++) {
                if (grid[i][j] === 2) {
                    queue.push([i,j])
                }
                if (grid[i][j] === 1) {
                    freshOrange++
                }
            }
        }

        console.log({freshOrange})

        let min = 0

        while(queue.length && freshOrange > 0) {
            const levelSize = queue.length;

            for (let k = 0; k < levelSize; k++) {
                const [i, j] = queue.shift();

                for (let [extraI, extraJ] of directions) {

                    let newI = i + extraI
                    let newJ = j + extraJ
                    if (newI < rowLen && newI >= 0 && newJ < colLen && newJ >= 0 && grid[newI][newJ] === 1) {
                            queue.push([newI, newJ])
                            grid[newI][newJ] = 2;
                    freshOrange--;
                        }

                }
            }
            min++;

        }

        return freshOrange === 0 ? min : -1
        
    }
}
