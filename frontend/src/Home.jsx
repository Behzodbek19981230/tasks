import { useState, useEffect } from "react"

function Home() {
   const [comments, setComments] = useState([])

   useEffect(() => {
      fetch('https://jsonplaceholder.typicode.com/comments')
         .then(res => res.json())
         .then(data => {
            setComments(data)

         })
         .catch(err => console.log(err)
         )
   }, [])


   return (
      <main style={
         {
            display: 'flex',
            flexWrap: 'wrap'
         }
      }>
         {comments.map(item =>
            <div className="card" key={item.id}>
               Name: {item.name}

               Body:{item.body}
            </div>
         )}

      </main>
   )
}
export default Home