//!targeting 
let input=document.getElementsByTagName('input')[0]
let ApplyBtn=document.getElementById('btn2')
let RandomBtn=document.getElementById('btn1')
let body=document.getElementsByTagName('body')[0]
//!ApplyBtn Event on Btn
ApplyBtn.addEventListener('click',function(e){
    console.log("hi");
    e.preventDefault()
    let value=input.value

    // value=value==="white"&&"green"//!just because white is not proper color for our webpage
    body.style.backgroundColor = value
    input.value=" "
    
})

//!handling event on random
RandomBtn.addEventListener("click",function(e){
    // e.preventDefault()
    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)
    let randomColor=`rgb(${r},${g},${b})`
    body.style.backgroundColor=randomColor
})