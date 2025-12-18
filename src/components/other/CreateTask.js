import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')
    const [priority, setPriority] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

        setNewTask({ taskTitle, taskDescription, taskDate, category, active: false, newTask: true, failed: false, completed: false })

        const data = userData

        data.employees.forEach(function (elem) {
            if (asignTo === elem.firstName) {
                elem.tasks.push(newTask)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
            }
        })
        setUserData(data)
        console.log(data);

        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate('')
        setTaskDescription('')
        setPriority('')

    }

    return (
        <div className='create-task-container'>
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
                className='create-task-form'
            >
                <div>
                    <h3 className='form-label'>Task Title</h3>
                    <input
                        value={taskTitle}
                        onChange={(e) => {
                            setTaskTitle(e.target.value)
                        }}
                        className='form-input' type="text" placeholder='Make a UI design'
                    />

                    <h3 className='form-label'>Assign To</h3>
                    <input
                        value={asignTo}
                        onChange={(e) => {
                            setAsignTo(e.target.value)
                        }}
                        className='form-input' type="text" placeholder='employee name'
                    />

                    <h3 className='form-label'>Date</h3>
                    <input
                        value={taskDate}
                        onChange={(e) => {
                            setTaskDate(e.target.value)
                        }}
                        className='form-input' type="date"
                    />

                    <h3 className='form-label'>Priority</h3>
                    <select
                        value={priority}
                        onChange={(e) => {
                            setPriority(e.target.value)
                        }}
                        className='form-input' type="text" placeholder='Task Priority'
                    >
                        <option></option>
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <h3 className='form-label'>Category</h3>
                    <input
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value)
                        }}
                        className='form-input' type="text" placeholder='design, dev, etc'
                    />


                    <h3 className='form-label'>Description</h3>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }}
                        className='form-input' name="" id="" cols="30" rows="10"></textarea>
                    <button className='create-task-btn'>Create Task</button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask
