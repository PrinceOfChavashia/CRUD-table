<script setup>
	const modelValue = defineModel({ type: Boolean, default: false });

	defineProps({
		name: {
			type: String,
			default: '',
		},
	});

	defineEmits(['confirm']);
</script>

<template>
	<v-dialog v-model="modelValue" max-width="400">
		<v-card>
			<v-card-title class="pt-5 text-h6">Подтверждение удаления</v-card-title>
			<v-card-text>
				Вы уверены, что хотите удалить
				<strong>{{ name }}</strong>?
				Это действие необратимо.
			</v-card-text>
			<v-card-actions class="pb-4 px-4">
				<v-spacer />
				<v-btn variant="text" @click="modelValue = false">Отмена</v-btn>
				<v-btn
					color="error"
					variant="flat"
					@click="$emit('confirm')"
				>
					Удалить
				</v-btn>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>
