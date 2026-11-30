let data1 = fetch('https://fakestoreapi.com/products')
// .then((result)=>{
//     return result.json()
// }).then((finaldata)=>{
//     console.log(finaldata);

// }).catch((err)=>{
//     console.log(err);

// })

async function myPromise(){
    try {
        let data = await data1
        let result = await data.json()
        console.log(result);

    }
    catch (err) {
        console.log(err);

    }
}
myPromise()