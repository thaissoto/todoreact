import { useState,useEffect } from 'react'
import FormatoTarea from '../components/FormatoTarea'
import Navbar from '../components/Navbar'
import Tareas from '../components/Tareas'
import Lista from '../components/lista'
import { getData } from '../services/fetch.js'

function Inicio() {
  const [listaTareas,setListaTareas] = useState([])

    useEffect(() => {
    const fetchTareas = async () => {
      try {
        const tareas = await getData("tareas"); 
        setListaTareas(tareas); 
      } catch (error) {
        console.error("Error al cargar las tareas:", error);
      }
    }
    fetchTareas()
    },[]);
  /*

  
    Crear el useEffect que dentro tenga una función asincrona que se llame fetchTareas
    dentro de la función llamamos al metodo getData

  */

  return (
    <>
    <Navbar/>
    <Tareas />
    <Lista listaTareas={listaTareas}/>
    </>
  )
}

export default Inicio