import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ToDoList from './ToDoListActividad.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToDoList />
  </StrictMode>,
)
