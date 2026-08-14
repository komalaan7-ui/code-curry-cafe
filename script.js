
// function greet() {
//     console.log('hii!');

// }
// greet();


// // function declaration
// function add(a,b) {
//     return a + b ;
// }
// console.log(add(5,5));

// //function expression
// const multiply = function(c,d) {
//     return c * d;

// }
// console.log(multiply(2,3));

// //arrow function
//  const gree = (name) => {
//     return 'hi' + name;

//  };
//  console.log(gree('komala'));

//  // anonymons function
//  setTimeout ( function() {
//     console.log('This is timeout function ');

//  }, 2000);


function changebg() {
    let r = Math.random() * 255;
    let g = Math.random() * 255;
    let b = Math.random() * 255;

    let body_bg = document.querySelector('body');

    body_bg.style.cssText = `background-color: rgb(${r} ${g} ${b})`;

    let h3_bg = document.getElementById('h3');

    h3_bg.innerHTML = `RGB: ${r} ${g} ${b}`;
}