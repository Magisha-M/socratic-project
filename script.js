async function sendMessage(){

let input=document.getElementById("userInput").value;

let chatbox=document.getElementById("chatbox");

chatbox.innerHTML+=`<div class="message user">You: ${input}</div>`;

document.getElementById("userInput").value="";

updateConfusion(input);

let response=await fetch("http://localhost:3000/chat",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({message:input})

});

let data=await response.json();

chatbox.innerHTML+=`<div class="message ai">AI: ${data.reply}</div>`;

chatbox.scrollTop=chatbox.scrollHeight;

speech(data.reply);

}

function updateConfusion(text){

let confusionWords=["confused","don't understand","not clear","help"];

let meter=document.getElementById("confusionMeter");

let level=0;

confusionWords.forEach(word=>{
if(text.toLowerCase().includes(word)){
level+=25;
}
});

meter.value=level;
}

function speech(text){

let speech=new SpeechSynthesisUtterance(text);

speechSynthesis.speak(speech);

}