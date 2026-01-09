let Computer = Math.floor(Math.random()*50)+1;

let guess = document.getElementById("guess-count");
let message = document.getElementById("message");
let count = 0;
console.log(Computer);
function Function(){
  count++;
  let value = document.getElementById("answer").value;
  guess.textContent=`Number of Guesses:${count}`
  
  
  if (value>Computer){
    
    message.textContent="Message: Too High";
  }
  else if(value<Computer){
    message.textContent="Message: Too Low";
  }
  else{
    message.textContent ="Message: Correct Good Job!"

  }
  console.log(count);
}