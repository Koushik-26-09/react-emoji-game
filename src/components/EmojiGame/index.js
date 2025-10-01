/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

const MAX_SCORE = 12

const shuffleEmojis = emojisList => {
  return emojisList.sort(() => Math.random() - 0.5)
}

class EmojiGame extends Component {
  state = {
    clickedEmojiIds: [],
    isGameInProgress: true,
    currentScore: 0,
    topScore: 0,
  }

  resetGame = () => {
    this.setState({
      clickedEmojiIds: [],
      isGameInProgress: true,
      currentScore: 0,
    })
  }

  onClickPlayAgain = () => {
    this.resetGame()
  }

  getUpdatedTopScore = currentScore => {
    const {topScore} = this.state
    if (currentScore > topScore) {
      this.setState({topScore: currentScore})
    }
  }

  onClickEmoji = id => {
    const {emojisList} = this.props
    const {clickedEmojiIds, currentScore} = this.state

    if (clickedEmojiIds.includes(id)) {
      this.getUpdatedTopScore(currentScore)
      this.setState({isGameInProgress: false})
      return
    }

    const newClickedEmojiIds = [...clickedEmojiIds, id]
    const newScore = currentScore + 1

    if (newScore === MAX_SCORE) {
      this.getUpdatedTopScore(newScore)
      this.setState({
        isGameInProgress: false,
        currentScore: newScore,
      })
      return
    }

    this.setState({
      clickedEmojiIds: newClickedEmojiIds,
      currentScore: newScore,
    })
  }

  renderEmojisList = () => {
    const {emojisList} = this.props
    const shuffledList = shuffleEmojis(emojisList)

    return (
      <ul className="emojis-list-container">
        {shuffledList.map(emojiDetails => (
          <EmojiCard
            key={emojiDetails.id}
            emojiDetails={emojiDetails}
            onClickEmoji={this.onClickEmoji}
          />
        ))}
      </ul>
    )
  }

  renderWinOrLoseCard = () => {
    const {currentScore} = this.state
    const isWon = currentScore === MAX_SCORE

    return (
      <WinOrLoseCard
        isWon={isWon}
        score={currentScore}
        onClickPlayAgain={this.onClickPlayAgain}
      />
    )
  }

  render() {
    const {isGameInProgress, currentScore, topScore} = this.state

    return (
      <div className="app-container">
        <NavBar
          currentScore={currentScore}
          topScore={topScore}
          isGameInProgress={isGameInProgress}
        />
        <div className="emoji-game-body">
          {isGameInProgress
            ? this.renderEmojisList()
            : this.renderWinOrLoseCard()}
        </div>
      </div>
    )
  }
}

export default EmojiGame
