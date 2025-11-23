import React from 'react'

const Image = ({person}) => {
   const {name, age, profession, city} = person
  return (
    <div>
        hello {name} , you are {age} year old and your profession is {profession}  and you are currently in {city}

        

    </div>
  )
}

export default Image