import React from 'react'

const Header = (props) => {

    const logOutUser = () => {
        localStorage.removeItem('loggedInUser')
        props.changeUser('')
        // window.location.reload()
    }


    return (
        <div className='header-container'>
            <h1 className='header-title'>Hello <br /> <span className='header-username'>{props.name} 👋</span></h1>
            <button onClick={logOutUser} className='logout-btn'>Log Out</button>
        </div>
    )
}

export default Header
