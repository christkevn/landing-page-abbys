import { getAdminDb } from "../lib/firebase-admin";
import { MENU } from "../lib/menu-data";

async function main() {
	const db = getAdminDb();
	const batch = db.batch();
	for (const p of MENU) {
		const { id, ...data } = p;
		batch.set(
			db.collection("products").doc(id),
			{ ...data, updatedAt: new Date() },
			{ merge: true },
		);
	}
	await batch.commit();
	console.log(`✓ Seeded ${MENU.length} products.`);
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});
