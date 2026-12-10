import './Medicos.css'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PaginaLayout from '../components/PaginaLayout'
import { supabase } from '../supabase'

function Medicos() {
  const [medicos, setMedicos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  useEffect(() => {
    async function buscarMedicos() {
      const { data, error } = await supabase
        .from('medicos')
        .select('*')
        .order('nome')

      if (error) {
        alert('Erro ao consultar medicos: ' + error.message)
      } else {
        setMedicos(data || [])
      }
      setCarregando(false)
    }
    buscarMedicos()
  }, [])

  async function excluirMedico(id) {
    const confirmar = window.confirm('Deseja mesmo excluir o medico?')
    if (!confirmar) return

    const { error } = await supabase
      .from('medicos')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir medico: ' + error.message)
    } else {
      alert('Medico excluído com sucesso!')
      setMedicos((listaAtual) =>
        listaAtual.filter((medico) => medico.id !== id)
      )
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-medicos">
        <div className="cabecalho-medicos">
          <h1>Medicos cadastrados</h1>
          <button
            className="botao-novo-paciente"
            onClick={() => navegar('/NovoMedico')}
          >
            Novo medico
          </button>
        </div>

        <table className="tabela-medicos">
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Área de atuação</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>
            {carregando ? (
              <tr>
                <td colSpan="4">Carregando medicos...</td>
              </tr>
            ) : medicos.length === 0 ? (
              <tr>
                <td colSpan="4">Nenhum medico cadastrado.</td>
              </tr>
            ) : (
              medicos.map((medico) => (
                <tr key={medico.id}>
                  <td>{medico.nome}</td>
                  <td>{medico.email}</td>
                  <td>{medico.area}</td>
                  <td>
                    <button
                      className="botao-acao"
                      onClick={() => navegar(`/EditarMedico/${medico.id}`)}
                    >
                      Editar
                    </button>

                    <button
                      className="botao-acao botao-excluir"
                      onClick={() => excluirMedico(medico.id)}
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
  )
}

export default Medicos