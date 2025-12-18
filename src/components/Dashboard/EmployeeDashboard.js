import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {

    return (
        <div className='employee-dashboard'>

            <Header changeUser={props.changeUser} name={props.name} data={props.data} />
            {/* <TaskListNumbers data={props.data} /> */}
            {/* <TaskList data={props.data} /> */}
        </div>
    )
}

export default EmployeeDashboard
