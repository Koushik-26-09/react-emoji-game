// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {emojiDetails, onClickEmoji} = props
  const {id, emojiName, emojiUrl} = emojiDetails

  const onEmojiClick = () => {
    onClickEmoji(id)
  }

  return (
    <li className="emoji-card">
      <button type="button" className="emoji-button" onClick={onEmojiClick}>
        <img src={emojiUrl} alt={emojiName} className="emoji-image" />
      </button>
    </li>
  )
}

export default EmojiCard
