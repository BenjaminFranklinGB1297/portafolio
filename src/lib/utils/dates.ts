export function formatDate(date: string, month: 'short' | 'long' = 'short'): string {
	return new Intl.DateTimeFormat('es', {
		day: '2-digit',
		month,
		year: 'numeric',
		timeZone: 'UTC'
	})
		.format(new Date(date))
		.replace('.', '')
		.toUpperCase();
}
