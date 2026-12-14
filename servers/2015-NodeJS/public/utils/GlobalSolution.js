class GlobalSolution {
    constructor(){
        this.Javascript_2015 = null;
        this.Python_2019 = null;
        this.Typescript_2020 = null;
        this.Python_2026 = null;
        this.ready = this.init()
    }

    async init() {
        this.Javascript_2015 = await this.loadSolution2015();
        this.Python_2019 = await this.loadSolution2019();
        this.Python_2026 = await this.loadSolution2026();
    }

    getYear(year){
        year = year.toString()
        return this[year];
    }

    async loadSolution2015() {
        return new Promise((resolve, reject) => {
            const Solution2015 = require("../solutions/Solution2015");
            resolve(new Solution2015());
        });
    }
    async loadSolution2019() {
        return new Promise((resolve, reject) => {
            const Solution2019 = require("../solutions/Solution2019");
            resolve(new Solution2019());
        });
    }
    async loadSolution2026() {
        return new Promise((resolve, reject) => {
            const Solution2026 = require("../solutions/Solution2026");
            resolve(new Solution2026());
        });
    }

    
}

module.exports = GlobalSolution;