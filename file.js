const fs = require('fs');

//read files

// fs.readFile('./blogs/blog1.txt',(err , data) =>{
//     if(err){
//         console.log(err);
//     }
//     console.log(data.toString());
// });

// console.log('last line');

// write files

// fs.writeFile('./blogs/blog1.txt', 'hello ,world', () => {
//     console.log('file  was written');
// });

// .....Non Blocking code....

// fs.writeFile('./blogs/blog2.txt', 'hello ,again', () => {
//     console.log('file  was written');
// });

// directroies

//  if (!fs.existsSync('./assets')) {
//     fs.mkdir('./assets', (err) => {
// if(err){
//     console.log(err);
// }
// console.log('folder created');
// });
//  } else{
//     fs.rmdir('./assets',(err) => {
//         if(err){
//             console.log(err);
//         }
//         console.log('folder deleted');
//     })
//  }

//  if(fs.existsSync('./blogs/deleteme.txt',)){
//     fs.unlink('./blogs/deleteme.txt' , (err) => {
// if (err){
//     console.log(err);
// }
// console.log('file deleted');
//     })
//  }




//fs.writeFileSync('./test.txt', 'this is a new file');
// .......Blocking code
fs.appendFileSync('./test.txt', ' this is an appended text');
fs.appendFileSync('./test.txt', new Date().toLocaleString() + '\n');