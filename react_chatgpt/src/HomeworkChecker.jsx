import React from 'react'       

const HomeworkChecker = ({hardwork}) => {
  return (
    <div>
        <h3>HomeworkChecker</h3>
        {
            hardwork ? <p>Great Job</p> : <p>Do it now </p>
        }

    </div>
  )
}

export default HomeworkChecker