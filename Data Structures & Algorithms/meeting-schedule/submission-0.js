/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {

        const timeSet = new Set();
        for (let item of intervals) {
            
            let starttime = item.start
            let endtime = item.end
            for (let i = starttime; i < endtime; i++) {
                if (timeSet.has(i)) {
                    return false;
                } else {
                    timeSet.add(i)
                }
            }
        }
        console.log({timeSet})
        return true;

    }
}
