import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PaginaLayout from '../components/PaginaLayout'
import { supabase } from '../supabase'
import './NovoPaciente.css'

function NovoPaciente() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const navegar = useNavigate()

    async function cadastrarPaciente(e) {
        e.preventDefault()

        if (nome === '' || email === '') {
            alert('Preencha todos os campos!')
            return
        }

        const { error } = await supabase
            .from('pacientes')
            .insert({
                nome: nome,
                email: email
            })

        if (error) {
            alert('Erro ao cadastrar paciente: ' + error.message)
        } else {
            alert('Paciente cadastrado com sucesso!')
            setNome('')
            setEmail('')
            navegar('/pacientes')
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-novo-paciente">
                <h1>Novo paciente</h1>
                <form onSubmit={cadastrarPaciente}>
                    <div className="campo-formulario">
                        <label>Nome completo</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite o nome completo"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>E-mail</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite o e-mail"
                        />
                    </div>

                    <button type="submit">
                        Cadastrar
                    </button>

                    <button type="button" onClick={() => navegar('/pacientes')}>
                        Voltar
                    </button>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovoPaciente