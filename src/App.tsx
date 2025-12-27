import { Route, BrowserRouter as Router, Routes} from 'react-router-dom';
import { PostList } from './app/features/posts/PostList';
// import './App.css';

function App() {
   return (
    <Router>
        <Routes>
            <Route path='/' element={
                <>
                    <PostList />
                </>
            }>

            </Route>
        </Routes>
    </Router>
  )
}

export default App;
