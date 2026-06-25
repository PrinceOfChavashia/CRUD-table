<script setup>
	import { ref } from 'vue';
	import ApplicantsTable from './components/ApplicantsTable.vue';

	const snackbar = ref(false);
	const snackbarMessage = ref('');
	const snackbarColor = ref('success');

	const onNotify = (message, color) => {
		snackbarMessage.value = message;
		snackbarColor.value = color;
		snackbar.value = true;
	};
</script>

<template>
	<v-app>
		<v-app-bar
			elevation="0"
			border="b"
			color="surface"
		>
			<v-app-bar-title>
				<span class="font-weight-bold">Справочник</span>
			</v-app-bar-title>
		</v-app-bar>

		<v-main class="bg-grey-lighten-4">
			<v-container
				fluid
				class="pa-6"
				style="max-width: 1400px"
			>
				<ApplicantsTable @notify="onNotify" />
			</v-container>
		</v-main>

		<v-snackbar
			v-model="snackbar"
			:color="snackbarColor"
			:timeout="3000"
			location="bottom right"
			rounded="lg"
		>
			{{ snackbarMessage }}
			<template #actions>
				<v-btn
					variant="text"
					icon="mdi-close"
					size="small"
					@click="snackbar = false"
				/>
			</template>
		</v-snackbar>
	</v-app>
</template>
