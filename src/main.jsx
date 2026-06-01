import { createRoot } from 'react-dom/client'
import Home from './Home'
import About from './About'
import { BrowserRouter,Routes,Route} from 'react-router'
createRoot(document.getElementById('root')).render(
    <div>
     <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
        </Routes>
    </BrowserRouter>
    </div>
)
