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

// let s=document.getElementsByTagName('section')[0]
// console.log(document.getElementsByTagName('section')[0]);

// console.log(s);
// console.log(section.innerHTML);//&-->this is how we can get html element
// section.innerHTML='<h1>Hello Html from js</h1>'

//~2.innertext()-->get or set html content

// let section = document.getElementsByTagName('section')[0]
// console.log(document.getElementsByTagName('section'));

// section.innertext = '<h1>Hello Javascript</h1>'
// section.innerHTML = '<img src="https://s.yimg.com/fz/api/res/1.2/CJ8SczoHHL84XIdit7g8oA--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpbGw7aD00MTI7cHhvZmY9NTA7cHlvZmY9MTAwO3E9ODA7c3M9MTt3PTM4OA--/https://i.pinimg.com/736x/21/0e/88/210e883eb29a4d611722807bbdbc1775.jpg"><img>'

//!3.Inserting Styling
// let section=document.getElementsByTagName('section')[0]
// section.style.color="red"
// section.style.backgroundColor="yellow"
// section.style.fontSize='10px'

//!Modifying Attributes

//~getAttribute
// let image=document.getElementsByTagName('img')[0]
// console.log(image.getAttribute('src'));
// console.log(image.getAttribute('atl'));

//~setAttribute
// image.setAttribute("src",'https://s.yimg.com/fz/api/res/1.2/CJ8SczoHHL84XIdit7g8oA--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpbGw7aD00MTI7cHhvZmY9NTA7cHlvZmY9MTAwO3E9ODA7c3M9MTt3PTM4OA--/https://i.pinimg.com/736x/21/0e/88/210e883eb29a4d611722807bbdbc1775.jpg')

//~removeAttribute
// let image = document.getElementsByTagName('img')[0]
// image.removeAttribute('src')

//~hasAttribute
// let image = document.getElementsByTagName('img')[0]
// console.log(image.hasAttribute("src"));

//!4.Creating Html element from js

// let head=document.createElement('h1')
// head.innerText="hello js"
// document.body.append(head)

let section = document.getElementsByTagName('section')[0]
section.innerHTML='<video src="https://pixabay.com/videos/download/x-384550_medium.mp4" controls=""></video>'
document.body.append(section)