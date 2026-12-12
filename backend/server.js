import express from 'express'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


dotenv.config()

const app=express()

app.use(express.json())

// Parolni hashlash

// async function hasPass(){
//    const password="12345678"
//    const hash=await bcrypt.hash(password,10)
//    // 2**14
//    console.log(hash)

//    const is_pass=await bcrypt.compare("12345678",hash)
//    console.log(is_pass)
// }
// hasPass()

const users=[
   {
      id:1,
      username:'user-1',
      password:'$2b$10$zD6OLqqOYdhGMVShQdSZteTPw0iBOJqftRLDLi7NW0vVW5aQNQj/u',
      age:14
   },
    {
      id:2,
      username:'user-2',
      password:'45455es5d',
      age:14
   },
    {
      id:3,
      username:'user-3',
      password:'45455es5d',
      age:14
   }

]

async function login(){
   const payload={
      username:'user-1',
      password:'123456'
   }

   const user=users.find(itm=>itm.username==payload.username)
   if(user){
      const is_pass=await bcrypt.compare(payload.password,user.password)
      console.log(is_pass);
      
      if(is_pass){
         const token=jwt.sign({id:user.id,role:'admin'},process.env.JWT_SECRET)
         return token
      }
      else{
         console.log("Parol xato")
      }

   }
   else{
      console.log("Username yoki password xato")
   }
}
async function changePass(){
   const newPass="12451"
   const user_id=2
   const user=  users.find(itm=>itm.id==user_id)
   const new_pass_hash= bcrypt.hash(newPass)
   user.password=new_pass_hash
}


   async function me(){
      const token =await login()
     const user= jwt.decode(token,process.env.JWT_SECRET)
     console.log(user)

      
   }
   me()





app.listen(process.env.PORT,()=>{
   console.log("Server ishlamoqda... "+process.env.PORT)
})
