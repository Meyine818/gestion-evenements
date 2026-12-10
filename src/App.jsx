import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Accueil from './pages/Accueil.jsx'
import Connexion from './pages/Connexion.jsx'
import DetailsSalle from './pages/DetailsSalle.jsx'
import Inscription from './pages/Inscription.jsx'
import ListeSalles from './pages/ListeSalles.jsx'
import PageIntrouvable from './pages/PageIntrouvable.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="salles" element={<ListeSalles />} />
        <Route path="salles/:id" element={<DetailsSalle />} />
        <Route path="connexion" element={<Connexion />} />
        <Route path="inscription" element={<Inscription />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  )
}
