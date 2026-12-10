import './Botao.css'

function Botao({ children, type = 'submit' }) {
    return (
        <button 
            type={type} 
            className="botao"
            style={{ width: 'auto', padding: '8px 22px', fontSize: '14px', display: 'block', margin: '15px auto 0' }}
        >
            {children}
        </button>
    )
}

export default Botao