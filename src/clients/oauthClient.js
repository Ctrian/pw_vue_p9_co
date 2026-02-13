import axios from "axios";

const obtenerToken = async (usuario, constrasena, rol) => {
    const respuesta = await axios.get('http://localhost:8080/obtenerToken', {
        headers: {
            'Content-Type': 'application/json'
        }, params: {
            'user': usuario,
            'password': constrasena,
            'rol': rol
        }
    }).then(respuesta => respuesta.data);
    return respuesta.token;
}

export async function obtenerTokenFachada(usuario, constrasena, rol) {
    return await obtenerToken(usuario, constrasena, rol);
}
