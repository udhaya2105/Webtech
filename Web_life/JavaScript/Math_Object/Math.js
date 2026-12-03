//!Math.pi
// let Pi=Math.PI
// console.log(Pi);

//!1.Math.Round

//~value <.5 rounds down the value
//~value >=.5 rounds up the value

// console.log(Math.round(10.2));
// console.log(Math.round(10.5));

//!2.Math.floor
//~values always rounds down 

// console.log(Math.floor(10.9));
// console.log(Math.floor(10.3));

//!3.Math.ceil
//~always rounds up the value

// console.log(Math.ceil(10.01));
// console.log(Math.ceil(10.0000001));

//!4.Math.trunc
//~cut off the decimal point same as floor

// console.log(Math.trunc(10.5));
// console.log(Math.trunc(10.000003));

//!Min and Max
//!5.Math.min
// console.log(Math.min(1,2,3,4,5));
// // console.log(Math.min([1,2,3]));//!not possible

//!6.Math.max
// console.log(Math.max(1,2,3,4,5));

//!Pow and sqrt
//!7.Math.pow(base,exponent);
// console.log(Math.pow(2,3));
// console.log(Math.pow(5,2));

//!8.Math.sqrt
// console.log(Math.sqrt(8));
// console.log(Math.sqrt(16));

//!9.Math.cbrt
// console.log(Math.cbrt(8));
// console.log(Math.cbrt(25));

//!10.Math.random()

//!0-1
// console.log(Math.random());

//!0-10
// console.log(Math.random()*10);

//!1-10
// console.log(Math.random()*10+1);

let min=20
let max=50
console.log(Math.floor(Math.random()*(max-min+1))+min);

//!11.Math.abs
console.log(Math.abs(-11));
