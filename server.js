const express=require("express")
const cors=require("cors")
const bodyParser=require("body-parser")

const app=express()

app.use(cors())
app.use(bodyParser.json())

app.post("/chat",async(req,res)=>{

let userMessage=req.body.message

let prompt=`
You are a Socratic tutor.
Do NOT give direct answers.
Guide the student using questions.

Student Question:
${userMessage}
`

// TEMPORARY RESPONSE (Replace with Gemini API)

let reply="Interesting question. What do you already know about this concept?"

res.json({reply:reply})

})

app.listen(3000,()=>{
console.log("Server running on port 3000")
})