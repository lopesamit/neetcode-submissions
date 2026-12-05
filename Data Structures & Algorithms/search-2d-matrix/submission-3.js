class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const rowLen = matrix.length;
        const colLen = matrix[0].length;


        const binarySearch = (row, col) => {
            let left = 0;
            let right = col;
            while (left <= right) {
                let mid = Math.floor((left + right) / 2);
                console.log({ left, right, mid });

                if (target === matrix[row][mid]) {
                    return true;
                } else if (target < matrix[row][mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }
            return false;
        }

        let right = colLen - 1;
        let row = 0;

        
        while (row < rowLen) {
            console.log({row, rowLen})

            if (target <= matrix[row][right]) {
                return binarySearch(row, right)
            } else {
                row++
            }
        }

        return false;

    }


}
