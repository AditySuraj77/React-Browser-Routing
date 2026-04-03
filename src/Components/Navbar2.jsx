import React from 'react'
import { useNavigate } from 'react-router-dom';

function Navbar2() {

    const navigate = useNavigate();
    return (
        <div>
            <div className='nav2'>
                <button onClick={() => navigate('/')}>Go to HomePage</button>
                <button onClick={() => navigate(-1)}>Back</button>
                <button onClick={() => navigate(+1)}>Next</button>
            </div>
        </div>
    )
}

export default Navbar2