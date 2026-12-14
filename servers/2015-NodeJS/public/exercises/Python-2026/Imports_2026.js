const ChildProcess = require('child_process');
const path = require('path')

const loadDay = (i) => new Promise((resolve) => {
        const fileName = `./day_${i}.py`
        const currentDaySolutions = {}
        const pythonScriptPath = path.resolve(__dirname, fileName);
        const python = ChildProcess.spawn('python', 
        [pythonScriptPath],
        {stdio: "pipe"})

        python.stdout.on('data', (data) =>{
            const modelData = data.toString().trim().split(" ").map(s => parseInt(s))
            
            modelData.forEach((n, p) => {
                const key = `part${p+1}`
                currentDaySolutions[key] = n
            });
            
            resolve(currentDaySolutions)
        })

        python.stderr.on('data', (data) => {
            console.warn(`Day ${i} warning: ${data}`);
        });
        
        python.on('close', (code) => {
            if (code !== 0) {
                console.warn(`Day ${i} did not finish (code ${code}); using zero values.`);
            }

            resolve({ part1: 0, part2: 0 });
        });

        python.on('error', (error) => {
            console.warn(`Day ${i} could not be started: ${error.message}`);
            resolve({ part1: 0, part2: 0 });
        });
})

module.exports = loadDay

