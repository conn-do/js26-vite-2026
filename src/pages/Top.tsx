import { Link } from "react-router"

export function Top() {
  return (
    <>
      <h1>TOPページ</h1>
      {/* サイト内は a タグではなく Link を使う */}
      <Link to="/mode/hal">HAL 東京</Link>
    </>
  )
}
