const loadDay = require('../exercises/Python-2026/Imports_2026.js')

class Solution2026 {
    constructor(){
        this.year = 2026;
        this.imports = {};
        this.pendingLoads = {};
    }

    async getDay(nInput){
        const dayKey = nInput.toString().startsWith('day')
            ? nInput.toString()
            : `day${nInput}`;

        if (!this.imports[dayKey]) {
            if (!this.pendingLoads[dayKey]) {
                const dayNumber = parseInt(dayKey.replace('day', ''));
                this.pendingLoads[dayKey] = loadDay(dayNumber).then((solutions) => {
                    this.imports[dayKey] = solutions;
                    delete this.pendingLoads[dayKey];
                    return solutions;
                });
            }

            return this.pendingLoads[dayKey];
        }

        return this.imports[dayKey];
    }
}

module.exports = Solution2026