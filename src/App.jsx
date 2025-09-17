import Counter from './counter'
import Users from './users'
import Friends from './friends'
import Batsman from './batsman'
import Posts from './posts'
import Players from './players'
import './App.css'
import { Suspense } from 'react'

// const fetchUsers=fetch('http://jsonplaceholder.typicode.com/users')
// .then(res=>res.json())


// const fetchFriends= async()=>{
//   const res=await fetch('http://jsonplaceholder.typicode.com/users');
//   return res.json()
// }

// const fetchPosts= async()=>{
//   const res=await fetch('http://jsonplaceholder.typicode.com/posts')
//   return res.json()
// }

function App() {

  // const friendsPromise=fetchFriends()

    // const postPromise=fetchPosts();

  function handleClick(){
    alert('I am clicked')
  }
 
  const handleClick3=()=>{
    alert('click 3')
  }

  const handleAdd5=(num)=>{
    const newNum=num+5
    alert(newNum)
  }
  return (
    <>
     
      <h1>Vite + React</h1>

      <Players></Players>

      {/* before 18 version, */}



      {/* <Suspense fallback={<h4>Posts are comming......</h4>}>
      <Posts postPromise={postPromise}></Posts>
      </Suspense> */}

      {/* <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}

    {/* <Suspense fallback={<h3>Friends are comming</h3>}>
    <Friends friendsPromise={friendsPromise}></Friends>
    </Suspense> */}

      <Batsman></Batsman>

      <Counter></Counter>
      <button  onClick={handleClick}> Click me</button>

       <button  onClick={ function handleClick2(){
        alert('Clicked2')
       }}> Click me 2</button>

       <button onClick={handleClick3}>Click Me 3</button>
       <button onClick={()=>alert('click 4')}>Click Me 4</button>

       <button onClick={()=>handleAdd5(10)}>Click Add 5</button> 
      
      
    </>
  )
}

export default App
