class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length !== t.length) return false

        const characterCounts = new Map<string, number>()
        for(const character of s) {
            characterCounts.set(character, (characterCounts.get(character) ?? 0) + 1)
        }

        for(const character of t) {
            const count = characterCounts.get(character) ?? 0 
            if(count <= 0 ) {
                return false
            }


            characterCounts.set(character, count - 1)
        }
        
        return true
    }
}
