// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { useContext } from 'react'
import { ThemeContext } from './context/ThemeContext'
import './App.css'
import TodosList from './components/TodosList'
import TodoInput from './components/TodosInput'
import FilterButtons from './components/FilterButtons'
import ThemeToggleButton from './components/ThemeToggleButton'

function App() {
  const themeContext = useContext(ThemeContext);
  const theme = themeContext?.theme || "light";
  // const [count, setCount] = useState(0)

  return (
    <>
    <div className={`app-container ${theme}`}>
      <h1>Todo App</h1>
      <h2>(Context API)</h2>
      <ThemeToggleButton />
      <TodoInput />
      <FilterButtons />
      <TodosList />
      <TodosList/>
    </div>
    </>
  );
}
export default App;

// function App() {
//   const themeContext = useContext(ThemeContext);
//   const theme = themeContext?.theme || "light";
//   // const [count, setCount] = useState(0)

//   return (
//     <>
//     <div className={app-container ${theme}}>
//       <h1>Todo App</h1>
//       <h2>(Context API)</h2>
//       <ThemeToggleButton />
//       <TodoInput />
//       <FilterButtons />
//       <TodosList/>
//     </div>
//     </>
//   );
// }

// export default App;
