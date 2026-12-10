import './Pacientes.css'
import { useState, useEffect } from 'react'
import reactLogo from '../assets/react.svg'
import { useNavigate } from 'react-router-dom'
import Botao from '../components/Botao'
import CampoTexto from '../components/CampoTexto'
import CartaoIndicador from '../components/CartaoIndicador'
import PaginaLayout from '../components/PaginaLayout'
import { supabase } from '../supabase'

function Pacientes() {
  const [pacientes, setPacientes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  useEffect(() => {
    async function buscarPacientes() {
      const { data, error } = await supabase
        .from('pacientes')
        .select('*')
        .order('nome')

      if (error) {
        alert('Erro ao consultar pacientes: ' + error.message)
      } else {
        setPacientes(data)
      }

      setCarregando(false)
    }

    buscarPacientes()
  }, [])

  async function ExcluirPaciente(id) {
    const confirmar = window.confirm('Deseja mesmo excluir o paciente?')

    if (!confirmar) {
      // Selecionou não
      alert(confirmar)
      return
    }

    const { error } = await supabase
      .from('pacientes')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir paciente: ' + error.message)
    } else {
      alert('Paciente excluido com sucesso!')
      // Atualiza a lista de pacientes
      setPacientes(pacientes.filter(paciente => paciente.id !== id))
    }
  }

  return (
    <>
      <PaginaLayout>
        <div className="pagina-pacientes">
          <div className="cabecalho-pacientes">
            <h1>Pacientes cadastrados</h1>

            <button className="botao-novo-paciente" onClick={() => navegar('/NovoPaciente')}>
              Novo paciente
            </button>
          </div>

          <table className="tabela-pacientes">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {carregando ? (
                <tr>
                  <td colSpan="3">
                    Carregando pacientes...
                  </td>
                </tr>
              ) : pacientes.length === 0 ? (
                <tr>
                  <td colSpan="3">
                    Nenhum paciente cadastrado.
                  </td>
                </tr>
              ) : (
                pacientes.map((paciente) => (
                  <tr key={paciente.id}>
                    <td>{paciente.nome}</td>
                    <td>{paciente.email}</td>
                    <td>
                      <button
                        className="botao-acao"
                        onClick={() => navegar(`/EditarPaciente/${paciente.id}`)}
                      >
                        Editar
                      </button>
                      <button
                        className="botao-acao botao-excluir"
                        onClick={() => ExcluirPaciente(paciente.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </PaginaLayout>
    </>
  )
}

export default Pacientes