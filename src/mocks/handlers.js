import { http, HttpResponse, delay } from 'msw';
import { db, getNextId, liveUpdateDb } from './db.js';

export const handlers = [
	http.get('/api/applicants', async ({ request }) => {
		await delay(200 + Math.random() * 150);

		const url = new URL(request.url);
		const page = Number(url.searchParams.get('page')) || 1;
		const perPage = Number(url.searchParams.get('perPage')) || 10;
		const search = url.searchParams.get('search') || '';
		const statusFilter = url.searchParams.get('statusFilter') || '';
		const sortBy = url.searchParams.get('sortBy') || 'createdAt';
		const sortDir = url.searchParams.get('sortDir') || 'desc';

		let result = [...db];

		if (search) {
			const q = search.toLowerCase();

			result = result.filter(a => a.fullName.toLowerCase().includes(q));
		}

		if (statusFilter)
			result = result.filter(a => a.status === statusFilter);

		result.sort((a, b) => {
			const va = a[sortBy];
			const vb = b[sortBy];
			const cmp = va < vb ? -1 : va > vb ? 1 : 0;

			return sortDir === 'asc' ? cmp : -cmp;
		});

		const total = result.length;
		const start = (page - 1) * perPage;
		const items = result.slice(start, start + perPage);

		return HttpResponse.json({ items, total });
	}),

	http.post('/api/applicants', async ({ request }) => {
		await delay(200 + Math.random() * 150);

		const data = await request.json();
		const applicant = {
			id: getNextId(),
			...data,
			createdAt: new Date().toISOString(),
		};

		db.push(applicant);

		return HttpResponse.json(applicant, { status: 201 });
	}),

	http.put('/api/applicants/:id', async ({ params, request }) => {
		await delay(200 + Math.random() * 150);

		const id = Number(params.id);
		const data = await request.json();
		const idx = db.findIndex(a => a.id === id);

		if (idx === -1)
			return HttpResponse.json({ message: 'Not found' }, { status: 404 });

		db[idx] = { ...db[idx], ...data };

		return HttpResponse.json(db[idx]);
	}),

	http.delete('/api/applicants/:id', async ({ params }) => {
		await delay(200 + Math.random() * 150);

		const id = Number(params.id);
		const idx = db.findIndex(a => a.id === id);

		if (idx === -1)
			return HttpResponse.json({ message: 'Not found' }, { status: 404 });

		db.splice(idx, 1);

		return new HttpResponse(null, { status: 204 });
	}),

	http.post('/api/live-update', async () => {
		liveUpdateDb();

		return new HttpResponse(null, { status: 204 });
	}),
];