export function SampleButton({ text }: { text: string }) {
  return <button onClick={() => alert(text)}>{text}</button>
}
