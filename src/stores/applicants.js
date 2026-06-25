import { defineStore } from 'pinia';
import { ref, reactive } from 'vue';
import {
	apiGetApplicants,
	apiCreateApplicant,
	apiUpdateApplicant,
	apiDeleteApplicant,
} from '../api/applicants';

export const useApplicantsStore = defineStore('applicants', () => {
	const items = ref([]);
	const total = ref(0);
	const loading = ref(false);
	const error = ref(null);

	const params = reactive({
		page: 1,
		perPage: 10,
		search: '',
		statusFilter: '',
		sortBy: 'createdAt',
		sortDir: 'desc',
	});

	const fetchApplicants = async () => {
		loading.value = true;
		error.value = null;

		try {
			const res = await apiGetApplicants({ ...params });

			items.value = res.items;
			total.value = res.total;
		} catch {
			error.value = 'Ошибка загрузки данных';
		} finally {
			loading.value = false;
		}
	};

	const createApplicant = async (data) => {
		const created = await apiCreateApplicant(data);

		await fetchApplicants();
		return created;
	};

	const updateApplicant = async (id, data) => {
		const updated = await apiUpdateApplicant(id, data);

		await fetchApplicants();
		return updated;
	};

	const deleteApplicant = async (id) => {
		await apiDeleteApplicant(id);

		if (items.value.length === 1 && params.page > 1)
			params.page--;

		await fetchApplicants();
	};

	return {
		items,
		total,
		loading,
		error,
		params,
		fetchApplicants,
		createApplicant,
		updateApplicant,
		deleteApplicant,
	};
});
