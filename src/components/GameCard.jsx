import React from 'react'

const GameCard = () => {
  // logic
  const username = "윤석우";
  const classData = ["game-card"]

  /**
   * 코드 컨벤션
   * my data
   * - camelCase: myData
   * - snake-case: my-data (html)
   * - PascalCase: MyData
   */

  // view
  return (
    <div className={classData}>
      <h2>{username}</h2>
      <p>Lv.3</p>
      <p>💎 다이아몬드 등급</p>
    </div>
  )
}

export default GameCard