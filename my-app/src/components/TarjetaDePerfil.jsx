export default 
    function TarjetaDePerfil({ usuario }) {
        return (
            <div style={{ border: "2px solid gray"}}>
            <h2>{usuario.nombre}</h2>
            <p>Profesion: {usuario.profesion}</p>
            <p>Edad: {usuario.edad}</p>
            </div>
        );
}