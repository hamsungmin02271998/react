import React from 'react'

const App = () => {
  const clickhandler = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    console.log(e)
  }

  return (
    <>
      <button onClick={clickhandler}>클릭하세요</button>
    </>
  )
}

export default App
