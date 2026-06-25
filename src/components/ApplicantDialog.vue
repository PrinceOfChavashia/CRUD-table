<script setup>
	import { ref, reactive, watch } from 'vue';
	import { formatPhone } from '../utils/format-phone.js';

	const modelValue = defineModel({ type: Boolean, default: false });

	const props = defineProps({
		applicant: {
			type: Object,
			default: null,
		},
	});

	const emit = defineEmits(['save']);

	const STATUS_ITEMS = [
		{ value: 'new', title: 'Новый' },
		{ value: 'in_work', title: 'В работе' },
		{ value: 'done', title: 'Выполнен' },
	];

	const formRef = ref();
	const saving = ref(false);

	const data = reactive({
		fullName: '',
		phone: '',
		status: 'new',
	});

	const rules = {
		required: v => !!v?.trim() || 'Обязательное поле',
		phone: v =>
			/^\+7\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(v) || 'Формат: +7(XXX)XXX-XX-XX',
	};

	watch(modelValue, open => {
		if (!open)
			return;

		if (props.applicant) {
			data.fullName = props.applicant.fullName;
			data.phone = props.applicant.phone;
			data.status = props.applicant.status;
		} else {
			data.fullName = '';
			data.phone = '';
			data.status = 'new';
		}
	});

	const handlePhoneInput = (e) => {
		data.phone = formatPhone(e.target.value);
	};

	const onSave = async () => {
		const { valid } = await formRef.value.validate();

		if (!valid)
			return;

		saving.value = true;

		try {
			emit('save', { ...data });
		} finally {
			saving.value = false;
		}
	};
</script>

<template>
	<v-dialog
		v-model="modelValue"
		max-width="500"
		persistent
	>
		<v-card>
			<v-card-title class="pt-5 text-h6">
				{{ applicant ? 'Редактировать заявку' : 'Новая заявка' }}
			</v-card-title>

			<v-card-text>
				<v-form ref="formRef">
					<v-text-field
						v-model="data.fullName"
						class="mb-3"
						label="ФИО *"
						variant="outlined"
						density="comfortable"
						autofocus
						:rules="[rules.required]"
					/>

					<v-text-field
						v-model="data.phone"
						class="mb-3"
						placeholder="+7(999)123-45-67"
						label="Телефон *"
						variant="outlined"
						density="comfortable"
						:rules="[rules.required, rules.phone]"
						@input="handlePhoneInput"
					/>

					<v-select
						v-model="data.status"
						label="Статус *"
						:items="STATUS_ITEMS"
						variant="outlined"
						item-title="title"
						item-value="value"
						density="comfortable"
						:rules="[rules.required]"
					/>
				</v-form>
			</v-card-text>

			<v-card-actions class="pb-4 px-4">
				<v-spacer />
				<v-btn variant="text" @click="modelValue = false">Отмена</v-btn>
				<v-btn
					color="primary"
					variant="flat"
					:loading="saving"
					@click="onSave"
				>
					Сохранить
				</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>
