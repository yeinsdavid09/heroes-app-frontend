export const getStatusColor = (status: string) => {
	const dictionary: Record<string, string> = {
		Active: 'bg-green-500',
		Inactivo: 'bg-gray-500',
		Retirado: 'bg-blue-500',
	};
	return dictionary[status] ?? 'bg-gray-500';
};

export const getCategoryColor = (category: string) => {
	const dictionary: Record<string, string> = {
		Hero: 'bg-blue-500',
		Villain: 'bg-red-500',
		Antihero: 'bg-gray-500',
	};
	return dictionary[category] ?? 'bg-gray-500';
};
