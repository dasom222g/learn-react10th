import React, { useEffect, useState } from 'react'

const Counter = () => {
  // logic
  // let num = 10;
  const [ num, setNum ] = useState(0)

  const handleIncrease = () => {
    // num = num + 1
    // num += 1
    setNum(num + 1) // 변경
    console.log("Click!!", num) // 변경 후
  }

  // 미션: 마이너스 버튼 클릭시 num값 1씩 감소. num 값 콘솔에 찍기

  const handleDecrease = () => {
    // num -= 1
    // 미션: 양수면 1씩 감소, 0이면 현재 값 그대로 유지할수 있도록 삼항연산자로 변경

    setNum(num > 0 ? num - 1 : num)
    console.log("🚀 ~ num:", num)
  }

  // useEffect: state의 변경이 일어나면 실행할 로직

  useEffect(() => {
    // num이라는 state의 변경이 일어날때마다 실행될 로직
    console.log(`값이 변경되었습니다: ${num}`)
  }, [num])
  

  // view
  return (
    <div style={{ textAlign: "center" }}>
      <h1>{num}</h1>
      <div className='button-area'>
        <button type='button' onClick={handleIncrease}>+</button>
        <button type='button' onClick={handleDecrease}>-</button>
      </div>
    </div>
  )
}

export default Counter