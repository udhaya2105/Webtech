//!Handling fetch method

// let data=fetch('',{
//     method:'POST'
// })

// let data = fetch('https://api.github.com/users')
//     .then((result) => {
//         return result.json()
//     }).then((finalData) => {
//         console.log(finalData);
//     }).catch((err) => {
//         console.log(err);
//     })

let data = fetch('https://api.github.com/users')
async function Handle() {
try{
        let result = await data
        let res=await result.json()
        console.log(res);
        // return result.json()
   
}
catch(err){
    console.log(err);
    
}
}
Handle()