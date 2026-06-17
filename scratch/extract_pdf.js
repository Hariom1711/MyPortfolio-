const fs = require('fs');
const zlib = require('zlib');

const buf = fs.readFileSync('Resume (Hariom Ojha).pdf');
let pos = 0;
while (pos < buf.length) {
  const streamIdx = buf.indexOf(Buffer.from('stream\r\n'), pos);
  if (streamIdx === -1) {
    const streamIdx2 = buf.indexOf(Buffer.from('stream\n'), pos);
    if (streamIdx2 === -1) break;
    pos = streamIdx2 + 7;
    continue;
  }
  const endIdx = buf.indexOf(Buffer.from('endstream'), streamIdx);
  if (endIdx === -1) break;
  const streamData = buf.slice(streamIdx + 8, endIdx);
  try {
    const decompressed = zlib.inflateSync(streamData);
    const text = decompressed.toString('utf8');
    
    // PDF text can be in BT ... ET blocks with Tj or TJ
    // Let's print out text strings inside parentheses
    const matches = text.match(/\(([^)]+)\)\s*(Tj|TJ)/g);
    if (matches) {
      matches.forEach(m => {
        // Extract content between parenthesis
        const start = m.indexOf('(');
        const end = m.lastIndexOf(')');
        if (start !== -1 && end !== -1) {
          const clean = m.slice(start + 1, end);
          if (clean.length > 1) {
            console.log(clean);
          }
        }
      });
    }
  } catch(e) {}
  pos = endIdx + 9;
}
