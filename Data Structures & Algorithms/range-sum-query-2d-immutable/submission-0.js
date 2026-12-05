class NumMatrix {
    /**
     * @param {number[][]} matrix
     */
    constructor(matrix) {
        const rows = matrix.length;
        const cols = matrix[0].length;

        this.matrixSum = new Array(rows + 1).fill(0).map(a => new Array(cols + 1).fill(0));

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const topBox = this.matrixSum[r][c + 1];
                const leftStrip = this.matrixSum[r + 1][c];
                const topLeftCorner = this.matrixSum[r][c]

                this.matrixSum[r + 1][c + 1] = matrix[r][c] + topBox + leftStrip  - topLeftCorner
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
        const bigBox = this.matrixSum[row2 + 1][col2 + 1]
        const topStrip = this.matrixSum[row1][col2 + 1]
        const leftStrip = this.matrixSum[row2 + 1][col1]

        const topLeftCorner = this.matrixSum[row1][col1]

        return bigBox - topStrip - leftStrip + topLeftCorner
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
