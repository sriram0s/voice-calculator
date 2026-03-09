const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
const recognition = new SpeechRecognition()

recognition.continuous = true
recognition.interimResults = false
recognition.lang = "en-US"

let isMuted=false

const display=document.getElementById("display")
const status=document.getElementById("status")
const muteBtn=document.getElementById("muteBtn")
const clearBtn=document.getElementById("clearBtn")

recognition.onresult=(event)=>{

if(isMuted) return

const transcript = event.results[event.results.length-1][0].transcript.toLowerCase().trim()

display.classList.add("active")

if(transcript.includes("equal") || transcript==="="){
try{
let result = eval(display.innerText.replace(/x/g,"*"))
display.innerText=result
}catch{
display.innerText="Error"
}
return
}

let processed = transcript
.replace(/plus/g,'+')
.replace(/minus/g,'-')
.replace(/into/g,'*')
.replace(/multiply/g,'*')
.replace(/divide/g,'/')
.replace(/one/g,'1')
.replace(/two/g,'2')
.replace(/three/g,'3')
.replace(/four/g,'4')
.replace(/five/g,'5')
.replace(/six/g,'6')
.replace(/seven/g,'7')
.replace(/eight/g,'8')
.replace(/nine/g,'9')
.replace(/zero/g,'0')
.replace(/[^0-9+\-*/.]/g,'')

if(processed!==""){
if(display.innerText==="0" || display.innerText==="Error"){
display.innerText=processed
}else{
display.innerText+=processed
}
}

}

recognition.onend=()=>{
display.classList.remove("active")
if(!isMuted) recognition.start()
}

recognition.start()

muteBtn.onclick=()=>{

isMuted=!isMuted

if(isMuted){
recognition.stop()
muteBtn.innerText="Unmute 🎤"
status.innerText="Muted"
}else{
recognition.start()
muteBtn.innerText="Mute 🔇"
status.innerText="Listening..."
}

}

clearBtn.onclick=()=>{
display.innerText="0"
status.innerText="Cleared"
}