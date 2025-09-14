mediaCollection = [
  // Books
  ["To Kill a Mockingbird", "1984", "The Great Gatsby"],
  
  // Movies
  ["Inception", "The Shawshank Redemption", "The Dark Knight"],
  
  // Mixed (Books & Movies)
  ["Harry Potter", "The Lord of the Rings", "The Hunger Games"]
];
for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
       console.log(mediaCollection[row][col]);        
    }        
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
    console.log(mediaCollection[1][index]);
    
}