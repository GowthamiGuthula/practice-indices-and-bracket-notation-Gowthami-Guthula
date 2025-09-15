mediaCollection = [
  ["To Kill a Mockingbird", "1984", "The Great Gatsby"],
  ["Inception", "The Shawshank Redemption", "The Dark Knight"],
  ["Harry Potter", "The Lord of the Rings", "The Hunger Games"]
];

for (let row = 0; row < 3; row++) {
    console.log(mediaCollection[row][0]);  
    console.log(mediaCollection[row][1]);  
    console.log(mediaCollection[row][2]);             
}

console.log(mediaCollection[0][0]);
console.log(mediaCollection[0][1]);
console.log(mediaCollection[0][2]);
console.log(mediaCollection[1][0]);
console.log(mediaCollection[1][1]);
console.log(mediaCollection[1][2]);
console.log(mediaCollection[2][0]);
console.log(mediaCollection[2][1]);
console.log(mediaCollection[2][2]);

for (let index = 0; index < 3; index++) {
    var indexofcollection =  mediaCollection[1][index]
    console.log(indexofcollection);
    
}