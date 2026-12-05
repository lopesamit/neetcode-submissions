class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        if (s.length === 1) {
            return false;
        }

        const bracketMap = {
            '(': ')',
            '[': ']',
            '{': '}',
        }

        const bracketStack = []

        for (let item of s) {
            if (bracketMap[item]) {
                bracketStack.push(item)
            } else if (bracketStack.length) {
                const currentPop = bracketStack[bracketStack.length - 1];
                if (bracketMap[currentPop] === item) {
                    bracketStack.pop()
                } else {
                    return false;
                }
            } else {
                return false
            }
        }

        return bracketStack.length === 0;
    }
}
