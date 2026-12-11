//!Handling Form
let inputFeild=document.getElementById("input")
inputFeild.addEventListener('change',handlingInput)
let inputvalue=''
function handlingInput(e){
    inputvalue=e.target.value
}
let btn=document.getElementsByTagName('button')[0]
btn.addEventListener('click',handlingClick)
function handlingClick(e){
    e.preventDefault()
    {
        console.log(inputvalue);
        
    }
}
//!Creating new Image element

let img=document.createElement("img")
img.setAttribute('src',inputvalue)
img.setAttribute("alt","PandaImage")

//!Styling Image
img.style.width="100px"
img.style.height="100px"
img.style.borderRadius='50%'
console.log("hi");
document.body.append(img)
