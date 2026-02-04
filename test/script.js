//b1
students = ["quý", "nam", "lan", "hùng", "nam"];

let newStudents = students.reverse();
console.log("mảng sau khi đảo ngược: ");
console.log(newStudents);

let checkName = prompt("nhập học sinh cần tìm:").trim();
let index = students.indexOf(checkName);
if (index != -1) {
  console.log(`đã tìm thấy học sinh ${checkName} tại vị trí ${index}`);
} else {
  console.log(`không tìm thấy ${checkName} trong mảng`);
}

let checkNam = students.indexOf("nam");
console.log(`vị trí tên nam đầu tiên của mảng là: ${checkNam} `);

//b2 --------------------------
money = [100, 200, 300, 400];
for (let i = 0; i < money.length; i++) {
  console.log(`index: ${i} có giá trị ${money[i]}`);
}
console.log("giá trị");
for (const Number in money) {
  console.log(Number);
}

console.log("index");
for (const Number of money) {
  console.log(Number);
}

console.log("tổng các chỉ số index chẵn");
let sum;
for (const Number of money) {
  console.log(Number);
}
