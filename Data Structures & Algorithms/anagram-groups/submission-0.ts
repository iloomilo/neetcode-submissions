class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map()
        let returnVal = []
        
        for(let i = 0; i < strs.length; i++) {
            const sortedValue = strs[i].split('').sort().join('')
            const index = map.get(sortedValue) ?? returnVal.length
            
            let data = returnVal[index] ?? []
            data.push(strs[i])
            returnVal[index] = data
            map.set(sortedValue, index)
        }

        return returnVal
    }
}
