class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxArea = 0;

        let p1 = 0;
        let p2 = heights.length - 1;

        while (p1 < p2) {

            const p1Height = heights[p1];
            const p2Height = heights[p2];

            const minHeight = p1Height < p2Height ? p1Height : p2Height;
            const breadth = p2 - p1;
            const area = minHeight * breadth;
            maxArea = maxArea > area ? maxArea : area;
            if(p1Height < p2Height) {
                p1++
            } else {
                p2--
            }

        }
        
                

        return maxArea;

    }
}
