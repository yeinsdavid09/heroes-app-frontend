import { RouterProvider } from 'react-router';

//* Styles
import './App.css';

//* Routes
import { appRoutes } from './App.routes';

function App() {
	return <RouterProvider router={appRoutes}></RouterProvider>;
}

export default App;
