class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const positionSpeed = [];

        for (let i = 0; i < position.length; i++) {
            positionSpeed.push([position[i], speed[i]])
        }

        positionSpeed.sort((a, b) => b[0] - a[0])

        let fleet = 0;
        let slowestTimeSoFar = 0;


        for (let [pos, spd] of positionSpeed) {
            const timeToTarget = (target - pos)/spd;

            if (timeToTarget > slowestTimeSoFar) {
                fleet++;
                slowestTimeSoFar = timeToTarget
            }
        }

        return fleet;
    }
}
