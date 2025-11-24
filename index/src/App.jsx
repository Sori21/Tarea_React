import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import Home from './Home'
import Productos from './Productos'
import Nosotros from './Nosotros'
import Contacto from './Contacto'
import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
            <img src="https://img.freepik.com/vector-premium/plantilla-grafica-vector-dulce-caramelo-logotipo-tienda-dulces-ilustracion-estilo-emblema-etiqueta_687309-65.jpg" height={100}></img>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" >
                  <span className="navbar-toggler-icon"></span>
            </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to='/'>Home</Link>
        </li>
        <li className="nav-item">
          <Link to='/productos' className="nav-link" href="#">Productos</Link>
        </li>
        <li className="nav-item">
          <Link to='/nosotros' className="nav-link" href="#">Nosotros</Link>
        </li>
        <li className="nav-item">
          <Link to='/contacto' className="nav-link" href="#">Contacto</Link>
        </li>
        </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Buscar...                    🔍" aria-label="search"/>
        <button className="btn btn-primary" type="button">Buscar</button>
      </form>
    </div>
  </div>
</nav>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/productos' element={<Productos />} />
        <Route path='/nosotros' element={<Nosotros />} />
        <Route path='/contacto' element={<Contacto />} />
      </Routes>

      {/* FOOTER */}
      <footer className="text-center py-4 mt-5">
        <div className="container">
          <p className="mb-0">&copy; 2025 Dulceria Sori. Todos los derechos reservados.</p>

          <div>
            <a href="/aviso" className="text-secondary small me-3">
              Aviso de Privacidad
            </a>
            <a href="/terminos" className="text-secondary small">
              Términos y Condiciones
            </a>
          </div>
        </div>
      </footer>
      </BrowserRouter>
    </>
  )
}

export default App
