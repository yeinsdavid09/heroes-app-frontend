import type { PropsWithChildren } from 'react';
import axios from 'axios';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

//* Environemnts
import { API_URL } from './environments/environment';

const queryClient = new QueryClient();

export const AppHttpProvider = ({ children }: PropsWithChildren) => {
	//#region --------------------------------- Html ---------------------------------

	return (
		<QueryClientProvider client={queryClient}>
			{children}
			<ReactQueryDevtools initialIsOpen={false} />
		</QueryClientProvider>
	);

	//#endregion
};

export const AppHttpApi = axios.create({
	baseURL: `${API_URL}/api`,
});
