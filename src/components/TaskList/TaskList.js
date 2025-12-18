import React from 'react'

const TaskList = ({ data }) => {
    return (<div id='tasklist' className='task-list-container'>
        {data.tasks.map((elem, idx) => {
            if (elem.active) {
                return <div key={idx} className='task-card bg-red'>
                    <div className='task-header'>
                        <h3 className='task-category'>{elem.category}</h3>
                        <h4 className='task-date'>{elem.taskDate}</h4>
                    </div>
                    <h2 className='task-title'>{elem.taskTitle}</h2>
                    <p className='task-description'>
                        {elem.taskDescription}
                    </p>
                </div>
            }
            if (elem.newTask) {
                return <div key={idx} className='task-card bg-blue'>
                    <div className='task-header'>
                        <h3 className='task-category'>{elem.category}</h3>
                        <h4 className='task-date'>{elem.taskDate}</h4>
                    </div>
                    <h2 className='task-title'>{elem.taskTitle}</h2>
                    <p className='task-description'>
                        {elem.taskDescription}
                    </p>
                </div>
            }
            if (elem.completed) {
                return <div key={idx} className='task-card bg-green'>
                    <div className='task-header'>
                        <h3 className='task-category'>{elem.category}</h3>
                        <h4 className='task-date'>{elem.taskDate}</h4>
                    </div>
                    <h2 className='task-title'>{elem.taskTitle}</h2>
                    <p className='task-description'>
                        {elem.taskDescription}
                    </p>
                </div>
            }
            if (elem.failed) {
                return <div key={idx} className='task-card bg-yellow'>
                    <div className='task-header'>
                        <h3 className='task-category'>{elem.category}</h3>
                        <h4 className='task-date'>{elem.taskDate}</h4>
                    </div>
                    <h2 className='task-title'>{elem.taskTitle}</h2>
                    <p className='task-description'>
                        {elem.taskDescription}
                    </p>
                </div>
            }
        })}
    </div>
    )
}

export default TaskList
