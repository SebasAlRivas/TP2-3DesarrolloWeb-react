export default 
    function TarjetaDePerfil({ usuario }) {
        return (
            <div style={{ border: "1px solid gray", padding: "10px", borderRadius: "8px", margin: "10px 0" }}>
            <h2>{usuario.nombre}</h2>
            <p>Profesion: {usuario.profesion}</p>
            <p>Edad: {usuario.edad}</p>
            </div>
        );
}