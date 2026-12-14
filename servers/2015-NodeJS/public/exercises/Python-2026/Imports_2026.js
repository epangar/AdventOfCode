const ChildProcess = require('child_process');
const path = require('path')

const loadDay = (i) => new Promise((resolve) => {
        const fileName = `./day_${i}.py`
        let stdout = ''
        const pythonScriptPath = path.resolve(__dirname, fileName);
        const python = ChildProcess.spawn('python', 
        [pythonScriptPath],
        {stdio: "pipe"})

        python.stdout.on('data', (data) =>{
            stdout += data.toString()
        })

        python.stderr.on('data', (data) => {
            console.warn(`Day ${i} warning: ${data}`);
        });
        
        python.on('close', (code) => {
            if (stdout.trim()) {
                console.log(`Day ${i} stdout:\n${stdout.trimEnd()}`);
            }

            if (code !== 0) {
                console.warn(`Day ${i} did not finish (code ${code}); using zero values.`);
                resolve({ part1: 0, part2: 0 });
                return;
            }

            const finalLine = stdout.trim().split(/\r?\n/).pop().trim()
            const match = finalLine.match(/^(.+)\s+(-?\d+)$/)

            if (!match) {
                console.warn(`Day ${i} produced an unexpected output; using zero values.`);
                resolve({ part1: 0, part2: 0 });
                return;
            }

            try {
                const part1 = JSON.parse(
                    match[1].replace(/\(/g, '[').replace(/\)/g, ']')
                )
                resolve({ part1, part2: parseInt(match[2], 10) });
            } catch (error) {
                console.warn(`Day ${i} output could not be parsed: ${error.message}`);
                resolve({ part1: 0, part2: 0 });
            }
        });

        python.on('error', (error) => {
            console.warn(`Day ${i} could not be started: ${error.message}`);
            resolve({ part1: 0, part2: 0 });
        });
})

module.exports = loadDay

