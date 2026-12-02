//!JSON

let userInfo={
    first_name:"Udhaya",
    last_name:"Mohan",
    height:154,
    age:21,
    flag:true,
}

//!JSON.stringify()-->which helps us to convert javascript object to JSON data

let JsonData=JSON.stringify(userInfo)
console.log(JsonData);
console.log(typeof JsonData);

//!JSON.parse()-->which helps us to convert JSON Data to javascript object

let ConvertedData=JSON.parse(JsonData)
console.log(ConvertedData);
console.log(ConvertedData.first_name);

