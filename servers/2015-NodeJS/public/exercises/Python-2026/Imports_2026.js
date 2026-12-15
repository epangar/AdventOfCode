const ChildProcess = require('child_process');
const path = require('path')

const pythonRunner = `
import contextlib
import io
import json
import runpy
import sys

day_number = sys.argv[1]
script_path = sys.argv[2]
script_output = io.StringIO()

with contextlib.redirect_stdout(script_output):
    namespace = runpy.run_path(script_path, run_name='__main__')

day = namespace['day' + day_number]
print(script_output.getvalue(), end='')
print(json.dumps([day.first, day.second]))
`

const loadDay = (dayNumber) => new Promise((resolve) => {
    const scriptPath = path.resolve(__dirname, `./day_${dayNumber}.py`);

    ChildProcess.execFile(
        'python',
        ['-c', pythonRunner, dayNumber.toString(), scriptPath],
        (error, stdout, stderr) => {
            if (stderr.trim()) {
                console.warn(`Day ${dayNumber} warning: ${stderr.trim()}`);
            }

            if (error) {
                console.warn(`Day ${dayNumber} did not finish: ${error.message}`);
                resolve({ part1: 0, part2: 0 });
                return;
            }

            const lines = stdout.trim().split(/\r?\n/)
            const finalLine = lines.pop()

            if (lines.length) {
                console.log(`Day ${dayNumber} stdout:\n${lines.join('\n')}`);
            }

            try {
                const parsed = JSON.parse(finalLine)

                if (!Array.isArray(parsed) || parsed.length !== 2) {
                    throw new Error('expected a two-element JSON array')
                }

                resolve({ part1: parsed[0], part2: parsed[1] });
            } catch (parseError) {
                console.warn(`Day ${dayNumber} output could not be parsed: ${parseError.message}`);
                resolve({ part1: 0, part2: 0 });
            }
        }
    )
})

module.exports = loadDay
