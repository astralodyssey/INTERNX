const admin = require('firebase-admin');

// Ensure that you have serviceAccountKey.json in the same root folder
// You can get this from Firebase Console -> Project Settings -> Service Accounts -> Generate New Private Key
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: 'internx-8b1cb' // Make sure this matches your project ID
});

const db = admin.firestore();

// The top 12 Indian companies for PM Internship Scheme
const pmCompanies = [
    { company: "Reliance Industries", location: "Multiple Locations", category: "Energy & Retail", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "Tata Consultancy Services", location: "Pan India", category: "IT Services", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "HDFC Bank", location: "Pan India", category: "Banking", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "ONGC", location: "Multiple Locations", category: "Oil & Gas", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "Infosys", location: "Pan India", category: "IT Services", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "NTPC", location: "Multiple Locations", category: "Power & Energy", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "Tata Steel", location: "Jamshedpur/Pan India", category: "Manufacturing", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "ITC Limited", location: "Pan India", category: "FMCG", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "Larsen & Toubro (L&T)", location: "Pan India", category: "Infrastructure", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "State Bank of India", location: "Pan India", category: "Banking", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "ICICI Bank", location: "Pan India", category: "Banking", applyLink: "https://pminternship.mca.gov.in/" },
    { company: "Mahindra & Mahindra", location: "Pan India", category: "Automotive", applyLink: "https://pminternship.mca.gov.in/" }
];

async function seedPMInternships() {
    console.log("Starting PM Internships database seeding...");
    const collectionRef = db.collection('pm_internships');

    let count = 0;

    for (const data of pmCompanies) {
        // Generate document ID from company name
        const docId = data.company.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, '-').replace(/^-|-$/g, '');

        // Random open roles count
        const openRoles = Math.floor(Math.random() * 50) + 10; // Between 10 and 60 roles
        const logoLetter = data.company.charAt(0).toUpperCase();

        const documentInfo = {
            id: docId,
            company: data.company,
            logoLetter: logoLetter,
            openRoles: openRoles,
            applyLink: data.applyLink,
            location: data.location,
            category: data.category,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };

        // Write to Firestore document
        await collectionRef.doc(docId).set(documentInfo);
        count++;
        console.log(`Successfully added: ${data.company}`);
    }

    console.log(`\n✅ Database seeding complete! Seeded ${count} Indian companies into 'pm_internships' collection.`);
}

seedPMInternships()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("❌ Error seeding PM internships database:", error);
        process.exit(1);
    });
