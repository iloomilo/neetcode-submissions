class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let seen = new Set<number>()

        for (const value of nums) {
            if(seen.has(value)) {
                return true
            }

            seen.add(value)
        }

        return false
    }
}
