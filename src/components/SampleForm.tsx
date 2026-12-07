import { useState } from "react"

export function SampleForm() {
  // 普通に変数を後から更新しても画面に反映されない
  // （レンダリングされない）
  // let lastName = ""
  // let firstName = ""
  // let fullName = "未入力"
  // [変数名, 更新関数] = useState(初期値)
  // 更新関数を実行すると画面が再レンダリングされる
  // （新しい変数に置き換わる）
  const [lastName, setLastName] = useState("")
  const [firstName, setFirstName] = useState("")
  const [fullName, setFullName] = useState("未入力")
  const [error, setError] = useState("")

  // コンポーネントのルート要素は1つだけにする
  return (
    <>
      <h2>Sample Form</h2>
      <form>
        <div>
          Last Name:
          <input type="text" onChange={(e) => setLastName(e.target.value)} />
        </div>
        <div>
          First Name:
          <input type="text" onChange={(e) => setFirstName(e.target.value)} />
        </div>
        <div>
          <input
            type="submit"
            onClick={(e) => {
              e.preventDefault() // フォーム送信されるのを止める
              if (lastName === "" || firstName === "") {
                setError("名前を入力してね")
              } else {
                setError("")
                setFullName(lastName + firstName)
              }
            }}
          />
        </div>
        {error && <div className="red">{error}</div>}
        <div>Full Name:{fullName}</div>
      </form>
    </>
  )
}
