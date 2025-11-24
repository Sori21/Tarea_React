export default function Productos(){
    return (
        <>
        {/* PRODUCTOS */}
      <div className="container my-5">
        <h2 className="text-center mb-4">💵  Catálogo de Productos  💳</h2>
        <div className="row g-4">
          {/* === PRODUCTO 1 === */}
          <div className="col-md-3">
            <div className="card h-100">
              <img src="https://m.media-amazon.com/images/I/71X1euUSclL._AC_SY300_SX300_QL70_ML2_.jpg" className="card-img-top" alt="Producto" />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Snickers Mini</h5>
                <p className="card-text">Muy dulce</p>
                <button className="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#detalleProducto1">🔍 Ver detalles...</button>
              </div>
            </div>
          </div>
          {/* MODAL PRODUCTO 1 */}
          <div className="modal fade" id="detalleProducto1" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Snickers Minis</h5>
                  <button className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <img src="https://m.media-amazon.com/images/I/81ufJIWG4RL._AC_SX569_.jpg" className="img-fluid mb-3" alt=""/>
                  <p>Snickers Mini Chocolate con leche Vitrolero 45 piezas de 9g</p>
                  <span className="badge bg-primary d-block mb-3">$190.00</span>
                  <h6 className="mt-3">Cantidad disponible</h6>
                  <select className="form-select mb-3" name="opciones">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                  <button className="btn btn-secondary me-2">Comprar ahora</button>
                  <button className="btn btn-primary" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                </div>
              </div>
            </div>
          </div>

          {/* Producto 2*/}
             <div className="col-md-3">
            <div className="card h-100">
              <img src="https://m.media-amazon.com/images/I/51wXXogsVQL._AC_.jpg" className="card-img-top" alt="Producto" />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title"> Xtremes Chupa Chups</h5>
                <p className="card-text">Acido y dulce a la vez</p>
                <button className="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#detalleProducto2">🔍 Ver detalles...</button>
              </div>
            </div>
          </div>
          {/* MODAL PRODUCTO 2 */}
          <div className="modal fade" id="detalleProducto2" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title"> Xtremes Chupa Chups</h5>
                  <button className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <img src="https://m.media-amazon.com/images/I/51-bokBrsBL._AC_.jpg" className="img-fluid mb-3" alt=""/>
                  <p>MARCA REAL Xtremes Chupa Chups Arcoiris Frutales 18 Piezas</p>
                  <span className="badge bg-primary d-block mb-3">$480.00</span>
                  <h6 className="mt-3">Cantidad disponible</h6>
                  <select className="form-select mb-3" name="opciones">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                  <button className="btn btn-secondary me-2">Comprar ahora</button>
                  <button className="btn btn-primary" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                </div>
              </div>
            </div>
          </div>
          {/* Producto 3*/}
              <div className="col-md-3">
            <div className="card h-100">
              <img src="https://m.media-amazon.com/images/I/717oCNwy40L._AC_SL1500_.jpg" className="card-img-top" alt="Producto" />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">CUANDA LUCKY GUMMYS OSITOS</h5>
                <p className="card-text">Gomitas</p>
                <button className="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#detalleProducto3">🔍 Ver detalles...</button>
              </div>
            </div>
          </div>
          {/* MODAL PRODUCTO 3 */}
          <div className="modal fade" id="detalleProducto3" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">CUANDA LUCKY GUMMYS OSITOS</h5>
                  <button className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <img src="https://m.media-amazon.com/images/I/810dAb2O3WL._AC_SL1500_.jpg" className="img-fluid mb-3" alt=""/>
                  <p> Gomitas de Grenetina | 6 Sabores Frutales | Suaves | Aciditas y Deliciosas | Una Bolsa de 1Kg</p>
                  <span className="badge bg-primary d-block mb-3">$195.00</span>
                  <h6 className="mt-3">Cantidad disponible</h6>
                  <select className="form-select mb-3" name="opciones">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                  <button className="btn btn-secondary me-2">Comprar ahora</button>
                  <button className="btn btn-primary" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                </div>
              </div>
            </div>
          </div>
          {/* Producto 4*/}
              <div className="col-md-3">
            <div className="card h-100">
              <img src="https://m.media-amazon.com/images/I/81Linz1WQoL._AC_SL1500_.jpg" className="card-img-top" alt="Producto" />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Nucita</h5>
                <p className="card-text">Tradicional</p>
                <button className="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#detalleProducto4">🔍 Ver detalles...</button>
              </div>
            </div>
          </div>
          {/* MODAL PRODUCTO 4 */}
          <div className="modal fade" id="detalleProducto4" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Nucita</h5>
                  <button className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <img src="https://m.media-amazon.com/images/I/81rKbVmT5YL._AC_SL1500_.jpg" className="img-fluid mb-3" alt=""/>
                  <p>Nucita, barrita trisabor con 16 piezas</p>
                  <span className="badge bg-primary d-block mb-3">$65.00</span>
                  <h6 className="mt-3">Cantidad disponible</h6>
                  <select className="form-select mb-3" name="opciones">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                  <button className="btn btn-secondary me-2">Comprar ahora</button>
                  <button className="btn btn-primary" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                </div>
              </div>
            </div>
          </div>
          {/* Producto 5*/}
              <div className="col-md-3">
            <div className="card h-100">
              <img src="https://m.media-amazon.com/images/I/81OimIL7acL._AC_SY300_SX300_QL70_ML2_.jpg" className="card-img-top" alt="Producto" />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Ricolino Picafresa</h5>
                <p className="card-text">Dulce y Acidito</p>
                <button className="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#detalleProducto5">🔍 Ver detalles...</button>
              </div>
            </div>
          </div>
          {/* MODAL PRODUCTO 5 */}
          <div className="modal fade" id="detalleProducto5" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Ricolino Picafresa</h5>
                  <button className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <img src="https://m.media-amazon.com/images/I/71EvIR-DO1L._AC_SX569_.jpg" className="img-fluid mb-3" alt=""/>
                  <p>Gomita Sabor Fresa Cubierta De Dulce Picoso, Bolsa 100 Pz De 6 G, Color Roja</p>
                  <span className="badge bg-primary d-block mb-3">$155.00</span>
                  <h6 className="mt-3">Cantidad disponible</h6>
                  <select className="form-select mb-3" name="opciones">
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                  <button className="btn btn-secondary me-2">Comprar ahora</button>
                  <button className="btn btn-primary" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* PAGINACION */}
      <div className="d-flex justify-content-center">
        <nav aria-label="Page navigation example">
          <ul className="pagination">
            <li className="page-item">
              <a className="page-link" href="#">
                &laquo;
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">1</a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">2</a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">3</a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                &raquo;
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
    );
}