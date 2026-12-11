let inputfied = document.getElementById('profile')
inputfied.addEventListener('submit', handlingsubmit)

function handlingsubmit(e) {
    e.preventDefault()
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let PhoneNo = document.getElementById('PhoneNo').value
    let age = document.getElementById('age').value

    console.log("Name: ", name);
    console.log("Email: ", email);
    console.log("PhoneNumber: ", PhoneNo);
    console.log("age: ", age);

    //&output
    let outputfield = document.getElementById('output')
    outputfield.innerHTML = "Name: " + name + "<br>" +"Email: " + email + "<br>" +"Phone_Number: " + PhoneNo+ "<br>" 
    console.log(outputfield.innerHTML);

    let img = document.createElement('img')
    img.setAttribute('src', 'https://tse1.mm.bing.net/th/id/OIP.CIpN6yd2rw3w3z5eWtEfZgHaEJ?r=0&pid=Api&h=220&P=0')

    img.style.width = '100px'
    img.style.height = '100px'
    img.style.borderRadius = '50%'
    outputfield.append(img)
    // document.body.append(img)
}