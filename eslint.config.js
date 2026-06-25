import pluginVue from 'eslint-plugin-vue';
import js from '@eslint/js';

export default [
	js.configs.recommended,
	...pluginVue.configs['flat/recommended'],
	{
		rules: {
			'vue/html-indent': ['warn', 'tab'],

			'vue/valid-v-slot': ['error', { allowModifiers: true }],

			'vue/max-attributes-per-line': ['warn', { singleline: { max: 2 }, multiline: { max: 1 } }],

			// это чтоб eslint не ругался на App.vue, отсальные компоненты соблюдают правило
			'vue/multi-word-component-names': 'off',

			// короткие кнопки типа <v-btn>Отмена</v-btn> нормально в одну строку
			'vue/singleline-html-element-content-newline': 'off',

			'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
		},
	},
];
