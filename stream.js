const fs = require('fs');
const readstream = fs.createReadStream('./blogs/blog2.txt', {encoding: 'utf-8'});
const writestream = fs.createWriteStream('./blogs/blog3.txt');

// readstream.on('data' , (chunk) => {
//     console.log('---NEW CHUNKS---');
//     console.log(chunk);
//     writestream.write('\nNEW CHUNK\n');
//     writestream.write(chunk);
// });

//piping
readstream.pipe(writestream);