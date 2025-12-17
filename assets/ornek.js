let age = prompt(`Yaşınızı Yazınız`);

if (age < 18) {
  console.log(`Reşit değil`);
}
else if (age >= 18 && age <= 65) {
  console.log(`Çalışma çağında`);
}
else if (age > 65) {
  console.log(`Emekli`);
}