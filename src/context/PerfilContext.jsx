import {createContext, useState, useContext} from "react";
const PerfilContext = createContext(null);
export function PerfilProvider({children}){
    const [perfil, setPerfil] = useState({
        name: 'RICK SANCHEZ',
        imageUrl: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
        imageSize: 90


    })
    const actualizarPerfil = (nuevoPerfil) => {
        setPerfil((prevPerfil) => ({
            ...prevPerfil,
            ...nuevoPerfil
        }));
    }
    return (
        <PerfilContext.Provider value={{ perfil, actualizarPerfil }}>
            {children}
        </PerfilContext.Provider>
    );

}
export function usePerfil(){
    const context = useContext(PerfilContext);
    if (!context) {
        throw new Error('usePerfil debe ser usado dentro del perfil provider');
    }
    return context;
}
