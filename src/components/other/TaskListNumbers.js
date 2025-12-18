import React from 'react'

const TaskListNumbers = ({ data }) => {
    return (<div className='task-list-numbers'>
        <div className='task-number-card bg-red'>
            <h2 className='task-number-count'>{data.taskCounts.newTask}</h2>
            <h3 className='task-number-label'>New Task</h3>
        </div>
        <div className='task-number-card bg-blue'>
            <h2 className='task-number-count'>{data.taskCounts.completed}</h2>
            <h3 className='task-number-label'>Completed Task</h3>
        </div>
        <div className='task-number-card bg-green'>
            <h2 className='task-number-count'>{data.taskCounts.active}</h2>
            <h3 className='task-number-label'>Accepted Task</h3>
        </div>
        <div className='task-number-card bg-yellow'>
            <h2 className='task-number-count'>{data.taskCounts.failed}</h2>
            <h3 className='task-number-label'>Failed Task</h3>
        </div>
    </div>
    )

}

export default TaskListNumbers
