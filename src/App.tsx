import Home from './pages/Home'
import { LocaleProvider } from './i18n/LocaleContext'

// Light/dark follows the visitor's system setting, as in the reference design.
function App() {
  return (
    <LocaleProvider>
      <Home />
    </LocaleProvider>
  )
}

export default App
