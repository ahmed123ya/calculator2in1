// let names=["Tawakkal","Ahmed","Ali","Hassan","Hussain","Ahmed","Ali"];
// let un=[]
// for(let i=0;i<names.length;i++){
//     if(!un.includes(names[i])){
//         un.push(names[i])
// }
// }
// console.log(un);

// let text= "Hello world, world welcome to the universe.";
// let find="world";
// let flag = false;
// let count=0;
// for(let i=0;i<text.length;i++){
// if(find==text.slice(i,i+find.length))
// {
    
// flag=true;
// count++;
// }
// }
// if(flag){
//     console.log(`${count} match`);
    
// // }
// // else{
// //     console.log("no match");
// // }
// let newtext=''
// let replaceWith="Earth";
// for(let i=0;i<text.length;i++){
//     if(find==text.slice(i,i+find.length))
// {
//         newtext+=replaceWith;
//         i+=find.length-1;
//         flag=true;
//         count++;
// }
// else{
//     newtext+=text[i];
// }
// }
// if(flag){
//     console.log(`${count} match replaced`);
// }
// else{
//     console.log("no match to replace");
// }
// console.log(newtext);


// var firstNames = ["BlueRay ", "Upchuck ", "Lojack ", "Gizmo ", "Do-Rag "];
//  var lastNames = ["Zzz", "Burp", "Dogbone", "Droop"];
//  var fullNames = [];
//  for (var i = 0; i < firstNames.length; i++) {
//  for (var j = 0; j < lastNames.length; j++) {
//  fullNames.push(firstNames[i] + lastNames[j]);
//  }
// }
// console.log(fullNames);

// for(let i=1;i<=100;i+=10){
//     for(let j=i;j<i+10;j++){
//         document.write(j+" ");
//     }
//     document.write("<br>");
// }

// let user=prompt("chooese rock paper scissors").toLocaleLowerCase()
// let choices=["rock","paper","scissors"];
// let comp=choices[Math.floor(Math.random()*3)];
// document.write(`User choice: ${user} <br> Computer choice: ${comp} <br>`);
// if(user==comp){
//     document.write("It's a tie!");
// }
// else if((user=="rock" && comp=="scissors") || (user=="paper" && comp=="rock") || (user=="scissors" && comp=="paper")){
//     document.write("User wins!");
// }
// else{
//     document.write("Computer wins!");
// }
// let usernum=+prompt("Enter a number from 1 to 10")
// let randomnum=Math.floor(Math.random()*10)+1;
// if(usernum==randomnum){
//     document.write("Congratulations! You guessed the correct number.");
// }
// else{
//     document.write(`Sorry, the correct number was ${randomnum}.`);
// }
// let usertoss=prompt("Choose heads or tails").toLowerCase();
// let randomtoss=Math.random()
// let toss
// if(randomtoss<0.5){
// toss="heads"
// }
// else{
//     toss="tails"
// }
// document.write(`user choice: ${usertoss} <br> coin toss: ${toss} <br>`);
// if(usertoss==toss){
//     document.write("You win the toss!");
// }
// else{
//     document.write("You lose the toss!");
// }


// Calculator functionality
function getvalue(val){
    document.getElementById("result").value += val;

}
function clearresult(){
    document.getElementById("result").value = '';
}
function calculate(){
    let expression=document.getElementById("result").value;
    document.getElementById("result").value=eval(expression);
}

function dell(){
    result.value=result.value.slice(0,-1)
}
var scientific=document.getElementById("scientific");
function toggle(){
    if(scientific.style.display==="none"){
        scientific.style.display="block";
        document.getElementById("btn").innerText="basic";
    }
    else{
        scientific.style.display="none";
        document.getElementById("btn").innerText="scientific";
    }
}
function sin(){
let deg = document.getElementById("result").value;
  let rad = deg * Math.PI / 180;
  document.getElementById("result").value = Math.sin(rad);    
}
function cos(){
    let deg = document.getElementById("result").value;
      let rad = deg * Math.PI / 180;
      document.getElementById("result").value = Math.cos(rad);    
    }

function tan(){
    let deg = document.getElementById("result").value;
      let rad = deg * Math.PI / 180;
      document.getElementById("result").value = Math.tan(rad);    
    }
function log(){
    let value = document.getElementById("result").value;
      document.getElementById("result").value = Math.log10(value);    
    }
function e(){
    document.getElementById("result").value = Math.E;    
    }
function ln(){
    let value = document.getElementById("result").value;
      document.getElementById("result").value = Math.log(value);    
    }
function pi(){
    document.getElementById("result").value = Math.PI;
}

function sqrt(){
    let value = document.getElementById("result").value;
      document.getElementById("result").value = Math.sqrt(value);    
    }

function power(){
    let value = document.getElementById("result").value;
      document.getElementById("result").value = Math.pow(value,2);    
    }
function factorial(){
    let value = parseInt(document.getElementById("result").value);
    let factorial = 1;
    for (let i = 1; i <= value; i++) {
        factorial *= i;
    }
    document.getElementById("result").value = factorial;
    }

    function exp(){
        let value = parseFloat(document.getElementById("result").value);
        document.getElementById("result").value = Math.exp(value);
    }
    function cuberoot(){
        let value = parseFloat(document.getElementById("result").value);
        document.getElementById("result").value = Math.cbrt(value);
    }