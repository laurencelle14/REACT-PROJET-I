import { useEffect, useState } from "react";

type Priority = "Urgente" | "Moyenne" | "Basse" 

type Todo = {
  id: number;
  text: string;
  priority: Priority
}

function App() {
  const [input ,setInput] = useState<string>("")
  const [Priority ,setPriority] = useState<Priority>("Moyenne")

  const savedTodos = localStorage.getItem("todos")
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : []
  const [todos ,setTodos] = useState<Todo[]>(initialTodos)

  // Permet d'exécuter un bout de code avant que le composant ne s'affiche 
  useEffect(() => {

  }, [todos])
  
  function addTodo(){
    // trim permet de verifier le contenu dans l'input
    if (input.trim() == ""){
      return
    }

    const newTodo: Todo = {
      id: Date.now(), // Exemple: date complète au moment de la création de la tache 
      text: input.trim(),
      priority: Priority
    }

    const newTodos = [newTodo , ...todos]
    setTodos(newTodos)
    setInput("")
    setPriority("Moyenne")
    console.log(newTodo)
    
  }


  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-t-lg">
       <div className="flex gap-4">
         <input 
           type="text" 
           className="input w-full"
           placeholder="Ajouter une tâche..."
           value={input}
          //  permet de mettre à jour en temps réel ce que l’utilisateur écrit dans un input.
          // détecte chaque modification dans un champ (input, select, textarea) et te permet de réagir immédiatement.
           onChange={(e) => setInput(e.target.value)}
         />
         <select 
           title="option"
           className="select w-full"
           value={Priority}
          //  permet de mettre à jour en temps réel ce que l’utilisateur choisi comme option.
           onChange={(e) => setPriority(e.target.value as Priority)}
         >
           <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
             <option value="Basse">Basse</option>
         </select>
         <button onClick={addTodo} className="btn btn-primary">
          Ajouter
         </button>
         <div className="flex justify-center size-140 rounded-b-lg"></div>
       </div>
      </div>
    </div>
  )
}

export default App
