import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const AllTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    return (
        <div className='all-tasks-container'>
            <div className='task-list-header'>
                <h2 className='column-header'>Employee Name</h2>
                <h3 className='column-header'>New Task</h3>
                <h5 className='column-header'>Active Task</h5>
                <h5 className='column-header'>Completed</h5>
                <h5 className='column-header'>Failed</h5>
            </div>
            <div className=''>
                {userData.employees.map(function (elem, idx) {
                    return <div key={idx} className='task-list-row'>
                        <h2 className='column-content'>{elem.firstName}</h2>
                        <h3 className='column-content text-blue'>{elem.taskCounts.newTask}</h3>
                        <h5 className='column-content text-yellow'>{elem.taskCounts.active}</h5>
                        <h5 className='column-content text-white'>{elem.taskCounts.completed}</h5>
                        <h5 className='column-content text-red'>{elem.taskCounts.failed}</h5>
                    </div>
                })}
            </div>


        </div>
    )
}

export default AllTask
