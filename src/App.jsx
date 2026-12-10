import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Pacientes from './pages/Pacientes'
import Medicos from './pages/Medicos'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'
import NovoPaciente from './pages/NovoPaciente'
import EditarPaciente from './pages/EditarPacientes'
import NovoMedico from './pages/NovoMedico'
import EditarMedico from './pages/EditarMedico'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSessao(session)
      setCarregando(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessao(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (carregando) {
    return <p>Carregando...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route 
          path="/dashboard" 
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          } 
        />
        <Route 
          path="/pacientes" 
          element={
            <RotaProtegida sessao={sessao}>
              <Pacientes />
            </RotaProtegida>
          } 
        />
        <Route 
          path="/medicos" 
          element={
            <RotaProtegida sessao={sessao}>
              <Medicos />
            </RotaProtegida>
          } 
        />
        <Route
          path="/NovoPaciente"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoPaciente />
            </RotaProtegida>
          }
        />
        <Route
          path="/EditarPaciente/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarPaciente />
            </RotaProtegida>
          }
        />
        <Route
          path="/NovoMedico"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoMedico />
            </RotaProtegida>
          }
        />
        <Route
          path="/EditarMedico/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarMedico />
            </RotaProtegida>
          }
        />
        <Route
          path="/medico"
          element={
            <RotaProtegida sessao={sessao}>
              <Medicos />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App