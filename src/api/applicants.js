const BASE = '/api/applicants';

/**
 * Получает список заявок с пагинацей, фильтрацией и сортировкой
 * @param {Object} params
 * @returns {Promise<{ items: Object[], total: number }>}
 */
const apiGetApplicants = async (params) => {
	const query = new URLSearchParams({
		page: params.page,
		perPage: params.perPage,
		search: params.search,
		statusFilter: params.statusFilter,
		sortBy: params.sortBy,
		sortDir: params.sortDir,
	});
	const res = await fetch(`${BASE}?${query}`);

	if (!res.ok)
		throw new Error('Ошибка загрузки данных');

	return res.json();
};

/**
 * Создает новую запись заявки
 * @param {Object} data
 * @returns {Promise<Object>}
 */
const apiCreateApplicant = async (data) => {
	const res = await fetch(BASE, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data),
	});

	if (!res.ok)
		throw new Error('Ошибка создания записи');

	return res.json();
};

/**
 * Обновляет заявку по ID
 * @param {number} id
 * @param {Object} data
 * @returns {Promise<Object>}
 */
const apiUpdateApplicant = async (id, data) => {
	const res = await fetch(`${BASE}/${id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data),
	});

	if (!res.ok)
		throw new Error('Ошибка обновления записи');

	return res.json();
};

/**
 * Удалет заявку по ID
 * @param {number} id
 */
const apiDeleteApplicant = async (id) => {
	const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' });

	if (!res.ok)
		throw new Error('Ошибка удаления записи');
};

const apiLiveUpdate = async () => {
	const res = await fetch('/api/live-update', { method: 'POST' });

	if (!res.ok)
		throw new Error('Ошибка live update');
};

export { apiGetApplicants, apiCreateApplicant, apiUpdateApplicant, apiDeleteApplicant, apiLiveUpdate };
