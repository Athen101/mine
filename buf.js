const buffer = Buffer.from('Node.js');

console.log("Hexadecimal form:", buffer.toString('hex'));

console.log("Original string:", buffer.toString());

buffer[0] = 67; // ASCII for 'C'

console.log("Modified string:", buffer.toString());