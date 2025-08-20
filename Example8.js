/* <html>
    <body>
        <script> */
//             const num1 = parseFloat(prompt("Enter first number: "));
// const num2 = parseFloat(prompt("Enter second number: "));
// const num3 = parseFloat(prompt("Enter third number: "));
// let largest;
// if(num1 >= num2 && num1 >= num3) {
//     largest = num1;
// }
// else if (num2 >= num1 && num2 >= num3) {
//     largest = num2;
// }
// else {
//     largest = num3;
// }
// console.log("The largest number is " + largest);


const n=parseInt(process.argv[2]);
let fact=1;
if(isNan(n)||n<0){
    console.log("Enter a valid positive integer");
}else{
    for(let i=1;i<=n;i++){
        fact*=i;
    }
    console.log(`Factorial of ${n} is $(fact)`);
}
//         </script>
//     </body>
// </html>