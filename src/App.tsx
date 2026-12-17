import { content } from './content.ts'

export default function App() {
  return (
    <main className="min-h-svh grid place-items-center p-6 text-center">
      <h1 className="font-title text-4xl text-primary-strong">{content.couple}</h1>
    </main>
  )
}
