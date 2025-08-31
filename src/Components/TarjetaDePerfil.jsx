import React from 'react'

export default function TarjetaDePerfil({nombre, profesion, edad}) {
  
    return (
    <div>
        <h1>Tarjeta de perfil</h1>
        <p>Nombre: {nombre}</p>
        <p>Profesion: {profesion}</p>
        <p>Edad: {edad}</p>
    </div>
  )
}
