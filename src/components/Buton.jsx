
function Buton({count,onClick}){

   
    return (
        <button onClick={onClick}>
            Hiciste click {count} veces.
        </button>
    )
}

export default Buton;