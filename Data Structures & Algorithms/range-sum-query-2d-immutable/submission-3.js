class NumMatrix {
    /**
     * @param {number[][]} matrix
     */
    constructor(matrix) {
        const rows = matrix.length;
        const cols = matrix[0].length;

        this.dp = new Array(rows + 1).fill(0).map(() => new Array(cols + 1).fill(0));

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {

                const dpR = r + 1;
                const dpC = c + 1;

                const topBox = this.dp[dpR - 1][dpC];
                const leftBox = this.dp[dpR][dpC - 1];
                const topLeftBox = this.dp[dpR - 1][dpC - 1];

                this.dp[dpR][dpC] = matrix[r][c] + topBox + leftBox - topLeftBox;
            }
        }
        
    }

    /**
     * @param {number} row1
     * @param {number} col1
     * @param {number} row2
     * @param {number} col2
     * @return {number}
     */
    sumRegion(row1, col1, row2, col2) {

        const topBox = this.dp[row2 + 1][col2 + 1];
        const topStrip = this.dp[row1][col2 + 1];
        const leftStrip = this.dp[row2 + 1][col1];
        const topLeftCorner = this.dp[row1][col1];


        return topBox - topStrip - leftStrip + topLeftCorner
       
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
