import { useState } from 'react'
import './Listagem.css'

export default function Listagem(){

    return (
        <>

        <main>

         <table border="1">
            <tr>
                <td>Nome</td>
                <td>Email</td>
                <td>Editar</td>
                <td>Excluir</td>
            </tr>

            <tr>
                <td>Isabella</td>
                <td>isabella@gmail.com</td>
                <td>📝</td>
                <td>🗑️</td>
            </tr>

            <tr>
                <td>Luiz</td>
                <td>luiz@gmail.com</td>
                <td>📝</td>
                <td>🗑️</td>
            </tr>

             <tr>
                <td>Larissa</td>
                <td>larissa@gmail.com</td>
                <td>📝</td>
                <td>🗑️</td>
            </tr>

         </table>
        </main>
        </>
    )
}