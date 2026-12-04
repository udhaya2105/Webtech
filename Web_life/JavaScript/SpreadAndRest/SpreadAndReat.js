//&Spread used with object,array,function-->Unpacking the value
// let array1=['udhaya','kani','Oviya']
// let CoppiedArray1=array1
// console.log("Before adding");
// console.log(CoppiedArray1);
// console.log(array1);
// CoppiedArray1.push('Hema')
// console.log("After Adding");
// console.log(CoppiedArray1);
// console.log(array1);

//!Copying array usin Spread

// let array=['udhaya','kani','Oviya']
// let CoppiedArray=[...array]
// CoppiedArray.push('xyz')
// console.log(CoppiedArray);
// console.log(array);

//!Combine multiple array
// let a=["rani","raja"]
// let b=["ramu","somu"]
// let NewMergedArray=[...a,...b]
// console.log(NewMergedArray);

//!Updating array
// let arr=["rani","sonu"]
// let updateArray=[...arr,"flag"]
// console.log(updateArray);

//!min and max
// let ar=[1,2,3,4,5]
// console.log(Math.min(...ar));

//!max
// console.log(Math.max(...ar));

//!Spread with Object
// let info1={
//     name:"somu",
//     age:80,
// }

// let info2={
//     name:"rani",
//     age:30,
// }
// let newObj={...info1,no:23}
// console.log(newObj);


// let NewObj={...info1,...info2}
// console.log(NewObj);

//!spread with function
// function addition(a,b,c,d,e){
//     let result=a+b+c+d+e
//     console.log(result);
    
// }
// let marks=[68,70,72,76,85]
// addition(...marks)

//!Spread with string

// let str='javascript'
// console.log(...str);
// console.log([...str]);

//&Rest-->pack the value
// function add(name,last_name,...marks){
//     // let result=a+b+c+d+e
//     // console.log(result);
//     console.log(name);
//     console.log(last_name);
//     console.log(marks);
// }
// let marks=[20,30,40,50,60]
// add(...marks)
// add(10,20)
// add(10,20,30)
// add(10,20,30,40)
// add("somu","ramu",70,80,90)

//!Destructure

// let array2=[1,2,3,234,235,236,237]
// let[num1,num2,...others]=array2
// console.log(...others);

//!Destructuring object
let info1={
    name:"somu",
    age:80,
    section:"A",
    flag:true
}
let newObject={...info1}
console.log(newObject);

