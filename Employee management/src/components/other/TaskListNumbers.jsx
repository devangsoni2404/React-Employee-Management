import React from 'react'

const TaskListNumbers = (props) => {

  const tasks = props.data?.tasks || []

  const newTask = tasks.filter(task => task.newTask).length
  const active = tasks.filter(task => task.active).length
  const completed = tasks.filter(task => task.completed).length
  const failed = tasks.filter(task => task.failed).length

  return (
    <div className='flex gap-5 text-white mt-5'>
      <p>New Task: {newTask}</p>
      <p>Active: {active}</p>
      <p>Completed: {completed}</p>
      <p>Failed: {failed}</p>
    </div>
  )
}

export default TaskListNumbers
