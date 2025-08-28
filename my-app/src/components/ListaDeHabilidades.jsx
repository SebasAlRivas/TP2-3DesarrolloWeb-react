export default 
    function ListaDeHabilidades({ habilidades }) {
        return (
            <div style={{ marginTop: "15px" }}>
            {habilidades.length > 0 ? (
                <ul>
                {habilidades.map((habilidad, index) => (
                    <li key={index}>{habilidad}</li>
                ))}
                </ul>
            ) : (
                <p>No hay habilidades</p>
            )}
            </div>
        );
}