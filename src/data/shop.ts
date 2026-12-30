export const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
type Weekday = typeof weekdays[number];

export const crops: {
	name: string;
	days: Weekday[];
	buy: number;
	sell: number;
	water: number;
}[] = [
	{ name: 'Apple tree', days: ['Mon', 'Tue'], buy: 50, sell: 550, water: 15 },
	{ name: 'Eggplant', days: ['Mon', 'Wed'], buy: 15, sell: 75, water: 2 },
	{ name: 'Bok choy', days: ['Tue', 'Thu'], buy: 10, sell: 37, water: 1 },
	{ name: 'Carrot', days: ['Tue', 'Fri'], buy: 5, sell: 30, water: 1 },
	{ name: 'Cabbage', days: ['Wed', 'Sat', 'Sun'], buy: 2, sell: 20, water: 1 },
];
