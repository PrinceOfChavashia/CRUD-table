import { computed, onUnmounted } from 'vue';
import { useApplicantsStore } from '../stores/applicants';
import { apiLiveUpdate } from '../api/applicants.js';

const LIVE_UPDATE_INTERVAL = 30000;

export const useApplicants = () => {
	const store = useApplicantsStore();

	let searchTimer = null;

	const setSearch = (value) => {
		if (searchTimer)
			clearTimeout(searchTimer);

		searchTimer = setTimeout(() => {
			store.params.search = value;
			store.params.page = 1;
			store.fetchApplicants();
		}, 400);
	};

	const setPage = (page) => {
		store.params.page = page;
		store.fetchApplicants();
	};

	const setPerPage = (perPage) => {
		store.params.perPage = perPage;
		store.params.page = 1;
		store.fetchApplicants();
	};

	const setStatusFilter = (status) => {
		store.params.statusFilter = status;
		store.params.page = 1;
		store.fetchApplicants();
	};

	const setSort = (by, dir) => {
		store.params.sortBy = by;
		store.params.sortDir = dir;
		store.params.page = 1;
		store.fetchApplicants();
	};

	const create = store.createApplicant;
	const update = store.updateApplicant;
	const remove = store.deleteApplicant;

	// обновляем данные каждые 30 секунд
	const liveTimer = setInterval(async () => {
		await apiLiveUpdate();
		await store.fetchApplicants();
	}, LIVE_UPDATE_INTERVAL);

	onUnmounted(() => {
		clearInterval(liveTimer);

		if (searchTimer)
			clearTimeout(searchTimer);
	});

	return {
		items: computed(() => store.items),
		total: computed(() => store.total),
		loading: computed(() => store.loading),
		error: computed(() => store.error),
		params: store.params,
		fetch: store.fetchApplicants,
		setSearch,
		setPage,
		setPerPage,
		setStatusFilter,
		setSort,
		create,
		update,
		remove,
	};
};