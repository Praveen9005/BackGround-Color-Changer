// const red=document.getElementById("red");
// const yellow=document.getElementById("yellow");
// const green=document.getElementById("green");
// const blue=document.getElementById("blue");
// const purple=document.getElementById("purple");

// const body=document.body;

// red.addEventListener("click",()=>{
//     body.style.backgroundColor="red"
// })

// green.addEventListener("click",()=>{
//     body.style.backgroundColor="green"
// })

// yellow.addEventListener("click",()=>{
//     body.style.backgroundColor="yellow"
// })

// purple.addEventListener("click",()=>{
//     body.style.backgroundColor="purple"
// })

// blue.addEventListener("click",()=>{
//     body.style.backgroundColor="blue"
// })


//Shortcut mehthod and using functions 


// const button=document.querySelectorAll('button');
// const body=document.body;

// button.forEach((button)=>{

//     button.addEventListener("click" ,()=>{

//         body.style.backgroundColor=button.id;

//     })


// })


//Optimize Code

const root=document.getElementById("root");
const body=document.body;

root.addEventListener("click",(event)=>{

    if(event.target.tagName==="BUTTON"){
    body.style.backgroundColor=event.target.id;
    }
    
});