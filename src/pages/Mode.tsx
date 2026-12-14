import { useParams } from "react-router"

// /mode/iko, /mode/hal /mode/:school
export function Mode() {
  const { school } = useParams()
  return (
    <>
      <p>学校: {school}</p>
    </>
  )
}
