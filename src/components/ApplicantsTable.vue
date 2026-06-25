<script setup>
	import { ref, onMounted } from 'vue';
	import { useApplicants } from '../composables/useApplicants';
	import ApplicantDialog from './ApplicantDialog.vue';
	import DeleteConfirmDialog from './DeleteConfirmDialog.vue';

	const emit = defineEmits(['notify']);

	const {
		items,
		total,
		loading,
		error,
		params,
		fetch,
		setSearch,
		setPage,
		setPerPage,
		setStatusFilter,
		setSort,
		create,
		update,
		remove,
	} = useApplicants();

	const STATUS_FILTER_ITEMS = [
		{ value: '', title: 'Все статусы' },
		{ value: 'new', title: 'Новый' },
		{ value: 'in_work', title: 'В работе' },
		{ value: 'done', title: 'Выполнен' },
	];

	const STATUS_COLOR = {
		new: 'blue',
		in_work: 'orange',
		done: 'green',
	};

	const STATUS_LABEL = {
		new: 'Новый',
		in_work: 'В работе',
		done: 'Выполнен',
	};

	const headers = [
		{ title: 'ФИО', key: 'fullName', sortable: true, minWidth: '200px' },
		{ title: 'Телефон', key: 'phone', sortable: false },
		{ title: 'Статус', key: 'status', sortable: false },
		{ title: 'Дата создания', key: 'createdAt', sortable: true },
		{ title: '', key: 'actions', sortable: false, align: 'end', width: '96px' },
	];

	const dialogOpen = ref(false);
	const editTarget = ref(null);
	const deleteDialogOpen = ref(false);
	const deleteTarget = ref(null);
	const actionLoading = ref(false);
	const searchRaw = ref('');
	let tableReady = false;

	const formatDate = (iso) =>
		new Date(iso).toLocaleString('ru-RU', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});

	const onTableOptions = (opts) => {
		if (!tableReady) {
			tableReady = true;
			return;
		}

		if (opts.sortBy.length > 0) {
			const { key, order } = opts.sortBy[0];

			if (key !== params.sortBy || order !== params.sortDir) {
				setSort(key, order);
				return;
			}
		}

		if (opts.itemsPerPage !== params.perPage) {
			setPerPage(opts.itemsPerPage);
			return;
		}

		if (opts.page !== params.page)
			setPage(opts.page);
	};

	const openCreate = () => {
		editTarget.value = null;
		dialogOpen.value = true;
	};

	const openEdit = (item) => {
		editTarget.value = item;
		dialogOpen.value = true;
	};

	const openDelete = (item) => {
		deleteTarget.value = item;
		deleteDialogOpen.value = true;
	};

	const onSave = async (payload) => {
		actionLoading.value = true;

		try {
			if (editTarget.value) {
				await update(editTarget.value.id, payload);
				emit('notify', 'Запись обновлена', 'success');
			} else {
				await create(payload);
				emit('notify', 'Запись создана', 'success');
			}

			dialogOpen.value = false;
		} catch {
			emit('notify', 'Ошибка при сохранении', 'error');
		} finally {
			actionLoading.value = false;
		}
	};

	const onDeleteConfirm = async () => {
		if (!deleteTarget.value)
			return;

		actionLoading.value = true;

		try {
			await remove(deleteTarget.value.id);
			emit('notify', 'Запись удалена', 'success');
		} catch {
			emit('notify', 'Ошибка при удалении', 'error');
		} finally {
			actionLoading.value = false;
			deleteDialogOpen.value = false;
			deleteTarget.value = null;
		}
	};

	onMounted(() => fetch());
</script>

<template>
	<v-card elevation="2" rounded="lg">
		<v-card-title class="d-flex align-center flex-wrap gap-2 pa-5">
			<div>
				<div class="text-h6 font-weight-bold">
					Справочник заявок
				</div>
				<div class="text-caption text-medium-emphasis">
					Всего записей: {{ total }}
				</div>
			</div>
			<v-spacer />
			<v-btn
				color="primary"
				prepend-icon="mdi-plus"
				@click="openCreate"
			>
				Добавить
			</v-btn>
		</v-card-title>

		<v-divider />

		<div class="pa-4">
			<v-row dense align="center">
				<v-col
					cols="12"
					sm="6"
					md="4"
				>
					<v-text-field
						v-model="searchRaw"
						label="Поиск по ФИО"
						prepend-inner-icon="mdi-magnify"
						variant="outlined"
						density="compact"
						clearable
						hide-details
						@update:model-value="setSearch($event ?? '')"
					/>
				</v-col>
				<v-col
					cols="12"
					sm="6"
					md="3"
				>
					<v-select
						:model-value="params.statusFilter"
						label="Статус"
						:items="STATUS_FILTER_ITEMS"
						item-title="title"
						item-value="value"
						density="compact"
						variant="outlined"
						hide-details
						@update:model-value="setStatusFilter($event)"
					/>
				</v-col>
			</v-row>
		</div>

		<v-alert
			v-if="error"
			class="mx-4 mb-2"
			type="error"
			closable
			:text="error"
		/>

		<v-data-table-server
			:headers="headers"
			:items="items"
			:items-length="total"
			:loading="loading"
			:page="params.page"
			:items-per-page="params.perPage"
			:sort-by="[{ key: params.sortBy, order: params.sortDir }]"
			:items-per-page-options="[5, 10, 25]"
			no-data-text="Нет данных"
			loading-text="Загрузка..."
			must-sort
			hover
			@update:options="onTableOptions"
		>
			<template #item.status="{ item }">
				<v-chip
					:color="STATUS_COLOR[item.status]"
					size="small"
					variant="tonal"
				>
					{{ STATUS_LABEL[item.status] }}
				</v-chip>
			</template>

			<template #item.createdAt="{ item }">
				{{ formatDate(item.createdAt) }}
			</template>

			<template #item.actions="{ item }">
				<v-btn
					icon
					size="small"
					variant="text"
					title="Редактировать"
					@click="openEdit(item)"
				>
					<v-icon>mdi-pencil-outline</v-icon>
				</v-btn>
				<v-btn
					icon
					size="small"
					variant="text"
					color="error"
					title="Удалить"
					@click="openDelete(item)"
				>
					<v-icon>mdi-delete-outline</v-icon>
				</v-btn>
			</template>

			<template #no-data>
				<div class="text-center py-10 text-medium-emphasis">
					<div class="text-body-1">Записи не найдены</div>
					<div class="text-caption mt-1">Попробуйте изменить параметры поиска</div>
				</div>
			</template>
		</v-data-table-server>
	</v-card>

	<ApplicantDialog
		v-model="dialogOpen"
		:applicant="editTarget"
		@save="onSave"
	/>

	<DeleteConfirmDialog
		v-model="deleteDialogOpen"
		:name="deleteTarget?.fullName ?? ''"
		@confirm="onDeleteConfirm"
	/>
</template>
