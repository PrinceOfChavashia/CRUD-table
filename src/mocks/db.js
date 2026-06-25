const NAMES = [
	'Уайт Уолтер Хартвелович',
	'Сноу Джон Кактотам',
	'Старк Тони Эдвардович',
	'Поттер Гарри Непомню',
	'Менетил Артас Аэаэаэ',
	'Холмс Шерлок Майкрофтович',
	'Морган Артур Фримен',
	'Фримен Гордон Рамзи',
	'Санчес Рик Мортимерович',
	'Макфлай Марти Отчество',
	'Бэггинс Фродо Бильбович',
	'Редфилд Крис Валентайнович',
];

const STATUSES = ['new', 'in_work', 'done'];

const randomPhone = () => {
	const d = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10));

	return `+7(${d.slice(0, 3).join('')})${d.slice(3, 6).join('')}-${d.slice(6, 8).join('')}-${d.slice(8).join('')}`;
};

const randomIso = (daysBack = 365) => {
	const ms = Date.now() - Math.floor(Math.random() * daysBack * 86_400_000);

	return new Date(ms).toISOString();
};

const db = Array.from({ length: 25 }, (_, i) => ({
	id: i + 1,
	fullName: NAMES[i % NAMES.length],
	phone: randomPhone(),
	status: STATUSES[i % 3],
	createdAt: randomIso(),
}));

let nextId = db.length + 1;

const getNextId = () => nextId++;

const liveUpdateDb = () => {
	if (Math.random() > 0.4 && db.length > 0) {
		const idx = Math.floor(Math.random() * db.length);
		const nextStatus = STATUSES[(STATUSES.indexOf(db[idx].status) + 1) % 3];

		db[idx] = { ...db[idx], status: nextStatus };
	} else {
		db.push({
			id: getNextId(),
			fullName: `${NAMES[Math.floor(Math.random() * NAMES.length)]} (авто)`,
			phone: randomPhone(),
			status: STATUSES[Math.floor(Math.random() * 3)],
			createdAt: new Date().toISOString(),
		});
	}
};

export { db, getNextId, liveUpdateDb };
