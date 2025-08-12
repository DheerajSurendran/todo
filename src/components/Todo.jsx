import React, { useState } from 'react'

    

const Todo = () => {
    function addItem(){
        const item=document.getElementById('item')
        alert('Task added',item)
        
    
    }
    
    function deleteItem(){
        const item=document.getElementById('item')
        alert("Task Deleted")
    }

    function displayItem(){
        const item=document.getElementById('item')
        
    }
  return (
    <div class="to">
      <h1>To-Do list</h1>
      <label htmlFor=""> Enter Task: </label>
      <input type="text" name="task" placeholder='enter task name'/> <br /> <br />
      <button type='submit'  onClick={addItem}>Add Task</button>
      <button type='submit' onClick={deleteItem}>Delete Task</button>
      
    </div>
  )
}

export default Todo
