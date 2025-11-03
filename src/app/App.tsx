import { RouterProvider } from 'react-router';
//* Providers
import { AppHttpProvider } from './App.http';

//* Styles
import './App.css';

//* Routes
import { appRoutes } from './App.routes';

function App() {
	return (
		<AppHttpProvider>
			<RouterProvider router={appRoutes}></RouterProvider>;
		</AppHttpProvider>
	);
}

export default App;
