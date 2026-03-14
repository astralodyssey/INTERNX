const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: 'internx-8b1cb'
});
const db = admin.firestore();

const withoutOfficialLinks = ["Paytm", "Zomato", "Swiggy", "Ola", "MakeMyTrip", "OYO", "Byju's", "Unacademy", "UpGrad", "Vedantu", "Flipkart", "Amazon India", "TCS", "Infosys", "Wipro", "Cognizant"];

async function updateLinks() {
    console.log("Removing apply links for companies without known official global internship portals...");
    const snapshot = await db.collection('internships').get();
    let batch = db.batch();
    let count = 0;

    // Process in batches
    for (const doc of snapshot.docs) {
        const data = doc.data();
        if (data.company && withoutOfficialLinks.includes(data.company)) {
            batch.update(doc.ref, { apply_link: null, has_official_link: false });
            count++;

            if (count % 400 === 0) {
                await batch.commit();
                batch = db.batch();
            }
        } else if (data.company) {
            batch.update(doc.ref, { has_official_link: true });
            count++;
            if (count % 400 === 0) {
                await batch.commit();
                batch = db.batch();
            }
        }
    }

    if (count % 400 !== 0) {
        await batch.commit();
    }
    console.log(`Updated ${count} records successfully!`);
}

updateLinks().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
