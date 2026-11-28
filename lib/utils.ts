export function formatRupiah(n: number): string {
	return (
		"Rp" +
		new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(
			Math.round(n),
		)
	);
}

export function formatK(n: number): string {
	return `${Math.round(n / 1000)}K`;
}

export function cn(...parts: Array<string | false | null | undefined>): string {
	return parts.filter(Boolean).join(" ");
}
