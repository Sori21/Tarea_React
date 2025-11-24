export default function Contacto() {
    return(
        <>
 <div className="container my-5">
    <h1 className="text-center mb-5">☺️ Hablemos de Dulces y Antojos ☺️</h1>
    
    <div className="row">
      
      <div className="col-md-6 mb-4">
        <h2 className="h4 mb-4">📧 Envíanos un Mensaje Directo 📧</h2>
        <form>
          <div className="mb-3">
            <label for="nombre" className="form-label">Nombre Completo</label>
            <input type="text" className="form-control" id="nombre" required />
          </div>
          <div className="mb-3">
            <label for="email" className="form-label">Correo electrónico</label>
            <input type="email" className="form-control" id="email" required />
          </div>
          <div className="mb-3">
            <label for="asunto" className="form-label">Asunto</label>
            <input type="text" className="form-control" id="asunto" required />
          </div>
          <div className="mb-3">
            <label for="mensaje" className="form-label">Tu Consulta</label>
            <textarea className="form-control" id="mensaje" rows="5" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">Enviar Consulta</button>
        </form>
      </div>
      
      <div className="col-md-6">
        <h2 className="h4 mb-4">Otras Formas de Contacto 📍</h2>
        
        <div className="card p-4 shadow-sm info-card">
          <ul className="list-unstyled">
            <li className="mb-3"><i className="bi bi-geo-alt-fill me-2 icon-primary"></i> <strong>Visítanos:</strong> Av. de los Insurgentes #123, Colonia Alturas, CLN</li>
            <li className="mb-3"><i className="bi bi-telephone-fill me-2 icon-primary"></i> <strong>Llámanos:</strong> (55) 1234-5678 (Horario: 9:00 a 18:00 L-V)</li>
            <li className="mb-3"><i className="bi bi-envelope-fill me-2 icon-primary"></i> <strong>Escríbenos:</strong> <a href="mailto:hola@Dulceriasori.com" className="text-decoration-none">hola@jugueteriasori.com</a></li>
            <li className="mb-3"><i className="bi bi-whatsapp me-2 icon-primary"></i> <strong>WhatsApp:</strong> <a href="https://wa.me/525512345678" className="text-decoration-none" target="_blank">(55) 1234-5678</a></li>
          </ul>

          <h5 className="mt-4 mb-3">¡Síguenos en Redes!</h5>
          <div>
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/ee/Logo_de_Facebook.png" height={100}></img>
            <img src="https://img.freepik.com/vector-gratis/icono-redes-sociales-vector-instagram-7-junio-2021-bangkok-tailandia_53876-136728.jpg" height={100}></img>
            <img src="https://img.freepik.com/psd-gratis/diseno-logotipo-redes-sociales_23-2151296966.jpg" height={100}></img>
          </div>
        </div>
        
        <h5 className="mt-5 mb-3">Nuestra Ubicación</h5>
        <div className="map-placeholder border rounded">
          <img src="https://i.blogs.es/ef32be/google-maps-portada/1200_800.webp" className="card-img-top" />
        </div>
      </div>
    </div>
  </div>
</>
);
}