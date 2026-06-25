/**
 * Применяет маску +7(XXX)XXX-XX-XX к сырому вводу
 * @param {string} raw
 * @returns {string}
 */
export const formatPhone = (raw) => {
	const digits = raw.replace(/\D/g, '');
	const d = digits.startsWith('7') || digits.startsWith('8') ? digits.slice(1) : digits;
	const t = d.slice(0, 10);

	let result = '';

	if (t.length >= 1)
		result = `+7(${t.slice(0, Math.min(3, t.length))}`;
	if (t.length > 3)
		result += `)${t.slice(3, Math.min(6, t.length))}`;
	if (t.length > 6)
		result += `-${t.slice(6, Math.min(8, t.length))}`;
	if (t.length > 8)
		result += `-${t.slice(8, 10)}`;

	return result;
};
