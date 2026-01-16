
export default function Contact({ email, phone, show }) {
  return (
    // Renderizado condicional usando el operador &&
    show && (
      <div style={{ border: '1px solid #ccc', padding: '10px', marginTop: '20px', borderRadius: '8px' }}>
        {/*  Estructura del componente */}
        <h3>Contacto</h3>
        <p>Email: {email}</p>
        <p>Teléfono: {phone}</p>
      </div>
    )
  );
}