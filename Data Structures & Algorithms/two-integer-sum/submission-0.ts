class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const neededValues = new Map()

        for(let i = 0; i < nums.length; i++) {
            const subtracted = target - nums[i]
            const missingIndex = neededValues.get(subtracted)
            if(missingIndex !== undefined) {
                return [missingIndex, i]
            }
            
            neededValues.set(nums[i], i)
        }

        return []
    }
}
 