const fs = require('fs');
const readline = require('readline');

const transcriptPath = 'C:\\Users\\vaibh\\.gemini\\antigravity-ide\\brain\\4e37b9a2-b1a8-4713-8af9-997e3923f9a5\\.system_generated\\logs\\transcript.jsonl';

const rl = readline.createInterface({
  input: fs.createReadStream(transcriptPath),
  output: process.stdout,
  terminal: false
});

rl.on('line', (line) => {
  try {
    const data = JSON.parse(line);
    if (data.tool_calls) {
      data.tool_calls.forEach(tc => {
        if (tc.name === 'generate_image') {
          console.log(`ImageName: ${tc.args.ImageName}`);
          console.log(`Prompt: ${tc.args.Prompt}`);
          console.log(`ImagePaths: ${JSON.stringify(tc.args.ImagePaths)}`);
          console.log('-----------------------------------');
        }
      });
    }
  } catch (e) {
    // ignore parse errors
  }
});
