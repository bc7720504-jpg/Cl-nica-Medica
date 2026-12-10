import { useState, useEffect } from 'react' 
import { useParams, useNavigate } from 'react-router-dom' 
import { supabase } from '../supabase' 
import PaginaLayout from '../components/PaginaLayout' 
import './EditarPacientes.css' 

function Paciente() {    
    
    const { id } = useParams()    
    const navegar = useNavigate()    
    const [nome, setNome] = useState('')    
    const [email, setEmail] = useState('')    
    
    useEffect(() => {        
        
        async function buscarPaciente() {            
            const { data, error } = await supabase                
            .from('pacientes')                
            .select('*')                
            .eq('id', id)                
            .single()  
            
            if (error) {                
                alert('Erro ao consultar paciente: ' + error.message)            
            } else {                
                setNome(data.nome)                
                setEmail(data.email)            
            }      
        }        
        buscarPaciente()    
    }, [id])    
    
    async function atualizarPaciente(e) {        
        e.preventDefault()        
        if (nome === '' || email === '') {            
            alert('Preencha todos os campos!')            
            return        
        }        
        const { error } = await supabase            
        .from('pacientes')            
        .update({                
            nome: nome,                
            email: email            
        })            
        .eq('id', id)          
        
        if (error) {                
            alert('Erro ao consultar paciente: ' + error.message)            
        } else {  
            alert('Paciente atualizado com sucesso!')            
            navegar('/pacientes')        
        }    
    }
    
    function Voltar() {
    navegar('/pacientes')
}
    
    return (        
    <PaginaLayout>            
        <div className="pagina-novo-paciente">                
            <h1>Editar paciente</h1>                
            <form onSubmit={atualizarPaciente}>                    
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
                        <button type="submit">                        
                            Salvar alterações                    
                            </button>=
                            <button type="button" onClick={Voltar}>
                                Voltar
                            </button>
             
                            </form>            
                            </div>        
                            </PaginaLayout>    
                            ) 
                        } 
                        
                        export default Paciente