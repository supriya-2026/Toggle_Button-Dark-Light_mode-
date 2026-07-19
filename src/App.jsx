import { useState,useEffect } from 'react'

import './App.css'

function App() {

   const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Load from localStorage on mount
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setIsDark(savedTheme === 'dark');
        }
    }, []);   // Run only once

    useEffect(() => {
        if (isDark) {
           
            document.body.style.backgroundColor="#121212";
            document.body.style.color="#ffffff";
            localStorage.setItem('theme', 'dark');
        } else {
            // document.body.classList.remove('dark');
            document.body.style.backgroundColor="#ffffff";
            document.body.style.color="#121212";
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);   // Run when theme changes

    return (
       <div className="container">
         <button onClick={() => setIsDark(!isDark)}>
            {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        </div>
        )
}

export default App
