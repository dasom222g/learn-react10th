import React from 'react'

const GameCard = ({ playerName = "플레이어", level, tierName, tier = "", onDuo }) => {
  // logic
  const classData = `game-card tier-${tier}`

  const handleClick = () => {
    onDuo(playerName, tierName)
  }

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
      <h2>{playerName}</h2>
      <p>Lv.{level}</p>
      <p>{tierName} 등급</p>
      <button type='button' onClick={handleClick}>듀오 신청</button>
    </div>
  )
}

export default GameCard