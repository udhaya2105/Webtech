// console.log(window.document);
// console.log(document);

//!Dom manupulation

//~1.Selecting Html elements

//&1.getElementById()-->if we want to select multiple id then we use getElementById()

// let heading=document.getElementById('head')
// console.log(heading);
// console.log(document.getElementById('head'));

//&2.getElementsByClassName()-->if we want to select multiple classes then we use getElementsByClassName

// let heading=document.getElementsByClassName('head')
// console.log(heading);

//&3.getElementsByTagName()-->if we want to select multiple tags then we use getElementsByTagName

// let heading=document.getElementsByTagName('h1')
// console.log(heading);

//&4.querySelector()-->it will target first matching element

// let head=document.querySelector('h1')
// console.log(head);

//&5.querySelectorAll()
// let head=document.querySelectorAll('h1')[0]
// console.log(head);
// console.log(document.querySelectorAll('h1'));

//!2.Modifying Html Content

//~1.innerHtml-->get or set html content

let section=document.getElementsByTagName('section')[0]
// console.log(document.getElementsByTagName('section')[0]);

// console.log(section);
console.log(section.innerHTML);//&-->this is how we can get html element
// section.innerHTML='<h1>Hello Html from js</h1>'


