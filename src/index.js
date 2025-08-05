function euclidean(a, b) {
  if (a % b === 0) {
    return b;
  }
  return euclidean(b, a % b);
}
console.log(euclidean(150, 30));
console.log(euclidean(6, 3));
console.log(euclidean(30, 150));
console.log(euclidean(1, 2));
