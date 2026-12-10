import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import './EditarMedico.css'

function Medico() {
    const { id } = useParams()
    const navegar = useNavigate()
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')

    useEffect(() => {
        async function buscarMedico() {
            const { data, error } = await supabase
                .from('medicos')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao consultar medico: ' + error.message)
            } else {
                setNome(data.nome)
                setEmail(data.email)
            }
        }
        buscarMedico()
    }, [id])

    async function atualizarMedico(e) {
        e.preventDefault()
        if (nome === '' || email === '') {
            alert('Preencha todos os campos!')
            return
        }
        const { error } = await supabase
            .from('medicos')
            .update({
                nome: nome,
                email: email
            })
            .eq('id', id)

        if (error) {
            alert('Erro ao consultar medico: ' + error.message)
        } else {
            alert('Medico atualizado com sucesso!')
            navegar('/medicos')
        }
    }

    function Voltar() {
        navegar('/medicos')
    }

    return (
        <PaginaLayout>
            <div className="pagina-editar-medico">
                <h1>Editar medico</h1>
                <form onSubmit={atualizarMedico}>
                    <div className="campo-formulario">
                        <label>Nome completo</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>
                    <div className="campo-formulario">
                        <label>E-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-salvar">
                        Salvar alterações
                    </button>
                    <button type="button" className="btn-voltar" onClick={Voltar}>
                        Voltar
                    </button>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default Medico