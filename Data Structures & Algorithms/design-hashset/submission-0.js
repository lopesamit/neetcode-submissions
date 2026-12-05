class MyHashSet {
    constructor() {
        this.hash = []
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key) {
        const exist = this.hash.find(a => a === key)
        if (exist || exist === 0) return;
        this.hash.push(key)
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        const len = this.hash.length;
        for (let i = 0; i < len; i++) {
            if (this.hash[i] === key) {
                if (i === len - 1) {
                    this.hash.pop()
                }
                const temp = this.hash[len - 1]
                this.hash[len - 1] = this.hash[i]
                this.hash[i] = temp;
                this.hash.pop()
                break;
            }
        }
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key) {
        console.log({key}, this.hash)
        const exist = this.hash.find(a => a === key)
        if (exist || exist === 0) return true;
        return false;
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */
