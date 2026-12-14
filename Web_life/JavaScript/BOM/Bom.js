//!1.window.alert

// window.alert("Logged In successfully")
// alert("Logged In Successfully")

//!2.window.confirm

// let userInput=window.confirm("Are you sure")
// console.log(userInput);

//!3.window.prompt

// let data=window.prompt("Enter your age")
// console.log(data);

//!4.window.open

// function handleClick(){
//     if(true){
//     window.open(
//         'https://www.google.com',
//         '_blank',
//         "width:400px,height:500px"
//     )
// }
// }

//!5.window.close
// function handleClick(){
//     if(true){
//         window.close()
//     }
// }

//!task
// let data1=window.prompt("Enter your sub1 mark")
// console.log(Number(data1));
// let data2=window.prompt("Enter your sub2 mark")
// console.log(Number(data2));
// let data3=window.prompt("Enter your sub3 mark")
// console.log(Number(data3));
// let data4=window.prompt("Enter your sub4 mark")
// console.log(Number(data4));
// let data5=window.prompt("Enter your sub5 mark")
// console.log(Number(data5));
// let data6=(data1+data2+data3+data4+data5/500)*100
// let data7=window.prompt("average mark :"+data6)

//!Location Object

// console.log(location.href);
// console.log(location.pathname);
// console.log(location.host);
// console.log(location.hostname);
// console.log(location.port);

// location.assign("https://www.google.com")

// function handlerload(){
//     location.reload()
// }


//!History Object

// function handleClick(){
//     console.log("hi");
    
//     window.history.forward()
//     //    history.go(2)
// }

//!storage Object

//&Local Storage

// let email='somu@gmail.com'
// let password="udhaya2109"
// // localStorage.setItem(email,password)
// let gettingDataFromBrowser=localStorage.getItem(email)
// // console.log(localStorage.key(0));
// // console.log(gettingDataFromBrowser);
localStorage.clear()

//&Session Storage

let email='somu@gmail.com'
let password="udhaya2109"
// sessionStorage.setItem(email,password)
let gettingDataFromBrowser=sessionStorage.getItem(email)
//  console.log(sessionStorage.key(0));
console.log(gettingDataFromBrowser);
