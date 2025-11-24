export default function Home() {
  return (
    <>
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img src="https://scontent.fmex4-2.fna.fbcdn.net/v/t39.30808-6/469334898_1525654138137828_412593724255553266_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=3a1ebe&_nc_ohc=ed5ZgxZOSFcQ7kNvwHX4jhN&_nc_oc=AdlPSGAr3L3--g0QRykOWNPDcaBFMqnRIZttiekme7OiJAMuFG7gwyyWxDPGRGWHTGI&_nc_zt=23&_nc_ht=scontent.fmex4-2.fna&_nc_gid=nJV_m-0FPShvrSjbJtU5tQ&oh=00_AfiZY0FmLDmHUm5CtGgtOj4fxiWzML7xqCxykLGUVbCmWQ&oe=692815F2" className="d-block mx-auto img-fluid" alt="Dulce o Salado" height={80} />
          </div>

          <div className="carousel-item">
            <img src="https://i.blogs.es/4bb32a/lolly-3448713_1920/1024_2000.jpg" className="d-block mx-auto img-fluid" alt="Paletas chupa-chups" />
          </div>

          <div className="carousel-item">
            <img src="https://ringpop.mx/wp-content/uploads/2024/05/HEADER_MX.png" className="d-block mx-auto img-fluid" alt="Haz pop" height="100" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Mas vendidos */}
      <section className="container my-3">
        <h2 className="text-center mb-4" id="titulo"> Mas Vendidos</h2>
        <div className="row g-4">
          {/* PRODUCTO 1 */}
          <div className="col-md-4">
            <div className="card h-100">
              <img src="https://m.media-amazon.com/images/I/81qR4fVX96L._AC_SL1500_.jpg" className="card-img-top" alt="Principe-Limon" />
              <div className="card-body">
                <h5 className="card-title">Principe-Galletas</h5>
                <p className="card-text">Las favoritas</p>
                <span className="badge bg-primary d-block mb-3">$51.00</span>
                <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#detalleProducto1">Ver detalles...</button>
              </div>
            </div>
          </div>
            {/*Detalles producto 1*/}
          <div className="modal fade" id="detalleProducto1" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Príncipe-Galletas</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                  <img src="https://m.media-amazon.com/images/I/81qR4fVX96L._AC_SL1500_.jpg" className="img-fluid mb-3" alt="" />
                  <p>Príncipe Galletas con Relleno Sabor Limón 5 pack</p>
                  <span className="badge bg-primary me-3"> $51</span>

                  <h6 className="mb-2">Cantidad disponible</h6>
                  <label htmlFor="opciones1" className="me-2">Cantidad:</label>
                  <select name="opciones" id="opciones1" className="mb-3">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>
                    <div className="mt-3">
                  <button type="button" className="btn btn-secondary me-3">Comprar ahora</button>
                  <button type="button" className="btn btn-primary" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCTO 2 */}
          <div className="col-md-4">
            <div className="card h-100">
              <img src="https://m.media-amazon.com/images/I/51bJhkUMYiL._AC_SX569_.jpg" className="card-img-top" alt="Mazapan" />
              <div className="card-body">
                <h5 className="card-title">Mazapan-De la rosa</h5>
                <p className="card-text">Favorito por siempre</p>
                <span className="badge bg-primary d-block mb-3">$75.00</span>
                <button className="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#detalleProducto2">Ver detalles...</button>
              </div>
            </div>
          </div>

          <div className="modal fade" id="detalleProducto2" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Mazapan-De la rosa</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>

                <div className="modal-body">
                  <img src="https://m.media-amazon.com/images/I/61e9VRVMUdL._AC_SL1080_.jpg" className="img-fluid mb-3" alt="" />
                  <p>De la Rosa Mazapán 12 piezas 28 grs</p>
                  <span className="badge bg-primary me-3"> $75.00</span>
                  

                  <h6 className="mb-2">Cantidad disponible</h6>
                  <label htmlFor="opciones2" className="me-2">Cantidad:</label>

                  <select name="opciones" id="opciones2" className="mb-3">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>

                  <div className="mt-3">
                  <button type="button" className="btn btn-secondary me-3">Comprar ahora</button>
                  <button type="button" className="btn btn-primary" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCTO 3 */}
          <div className="col-md-4">
            <div className="card h-100">
              <img src="https://i.pinimg.com/1200x/f2/ef/57/f2ef57b6523d19b11bb07043db117384.jpg" className="card-img-top" alt="chocolate" />
              <div className="card-body">
                <h5 className="card-title">Kinder Bueno</h5>
                <p className="card-text">Fan del chocolate</p>
                <span className="badge bg-primary d-block mb-3">$30.00</span>
                <button className="btn btn-primary mt-auto" data-bs-toggle="modal" data-bs-target="#detalleProducto3">Ver detalles...</button>
              </div>
            </div>
          </div>

          <div className="modal fade" id="detalleProducto3" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Kinder Bueno</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>

                <div className="modal-body">
                  <img src="https://i.pinimg.com/1200x/f2/ef/57/f2ef57b6523d19b11bb07043db117384.jpg" className="img-fluid mb-3" alt="" />
                  <p>Si eres fan del chocolate, este kinder bueno es para ti</p>
                  <span className="badge bg-primary"> $30.00</span>

                  <h6>Cantidad disponible</h6>
                  <label htmlFor="opciones3">Cantidad:</label>

                  <select name="opciones" id="opciones3">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                  </select>

                  <button type="button" className="btn btn-secondary mt-3">Comprar ahora</button>
                  <button type="button" className="btn btn-primary mt-2" data-bs-dismiss="modal"> 🛒 Agregar al carrito</button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
