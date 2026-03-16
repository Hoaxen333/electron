import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Sidebar - Fixa à esquerda */}
      <aside style={{ 
        width: '250px', 
        background: '#1e1e1e', 
        color: 'white', 
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        borderRight: '1px solid #f1f1f1'
      }}>
        <h2 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Meu App Electron</h2>
        
        <Link to="/" style={linkStyle}>Início</Link>
        <Link to="/config" style={linkStyle}>Configurações</Link>
        
        <div style={{ marginTop: 'auto', fontSize: '0.8rem', color: '#666' }}>
          v1.0.0
        </div>
      </aside>

      {/* Área do Conteúdo - Onde as páginas aparecem */}
      <main style={{ flex: 1, padding: '40px', background: '#121212', color: 'white', overflowY: 'auto' }}>
        <Outlet /> {/* <-- Isso aqui é onde o conteúdo da Rota será injetado */}
      </main>
    </div>
  )
}

const linkStyle = {
  color: '#bbb',
  textDecoration: 'none',
  padding: '10px',
  borderRadius: '5px',
  background: '#2d2d2d',
  transition: 'background 0.2s'
}