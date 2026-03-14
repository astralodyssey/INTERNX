const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: 'internx-8b1cb'
});

const db = admin.firestore();

const companiesData = [
    { name: "Google", industry: "Technology", website: "careers.google.com", location: "Global", internshipCount: 50 },
    { name: "Microsoft", industry: "Technology", website: "careers.microsoft.com", location: "Global", internshipCount: 40 },
    { name: "Tesla", industry: "Automotive", website: "tesla.com/careers", location: "Remote", internshipCount: 15 },
    { name: "JP Morgan", industry: "Finance", website: "jpmorgan.com", location: "New York", internshipCount: 20 },
];

const roles = ["Software Engineering Intern", "Data Science Intern", "Product Management Intern", "UI/UX Design Intern"];
const domains = ["Technology", "E-commerce", "Finance", "Healthcare"];
const locations = ["Bangalore", "Remote", "San Francisco", "London"];
const allSkills = ["JavaScript", "Python", "Java", "React", "Node.js", "SQL", "Machine Learning", "Figma", "Agile"];

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomItems = (arr, count) => arr.sort(() => 0.5 - Math.random()).slice(0, count);

async function seedDatabase() {
    console.log("Starting comprehensive database seeding...");

    // 1. Seed Companies
    console.log("Seeding companies...");
    const companyRefs = {};
    const companiesBatch = db.batch();
    for (const comp of companiesData) {
        const ref = db.collection('companies').doc();
        companiesBatch.set(ref, {
            ...comp,
            logo: `https://logo.clearbit.com/${comp.website}`,
            description: `Leading company in ${comp.industry}`,
            verified: true,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
        companyRefs[comp.name] = ref.id;
    }
    await companiesBatch.commit();

    // 2. Seed Internships
    console.log("Seeding internships...");
    const internBatch = db.batch();
    for (let i = 0; i < 50; i++) {
        const comp = getRandomItem(companiesData);
        const ref = db.collection('internships').doc();
        const role = getRandomItem(roles);
        const internData = {
            company: comp.name,
            companyId: companyRefs[comp.name],
            role: role,
            industry: comp.industry,
            location: getRandomItem(locations),
            mode: getRandomItem(["Remote", "Hybrid", "Onsite"]),
            skills_required: getRandomItems(allSkills, 3), // Match existing field name
            stipend: Math.floor(Math.random() * 50000) + 10000,
            duration: "3-6 Months",
            experienceLevel: "Beginner",
            matchScore: Math.floor(Math.random() * 100), // Note: Frontend calculates actual matching dynamically
            apply_link: `https://${comp.website}/internships`,
            has_official_link: true,
            description: `Exciting opportunity as a ${role} at ${comp.name}.`,
            postedDate: admin.firestore.FieldValue.serverTimestamp(),
            deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
            logoLetter: comp.name.charAt(0).toUpperCase(),
            views: Math.floor(Math.random() * 1000),
            clicks: Math.floor(Math.random() * 500),
            applications: Math.floor(Math.random() * 100),
            verified: true,
            source: "Official"
        };
        internBatch.set(ref, internData);
    }
    await internBatch.commit();

    // 3. Seed Skills Library
    console.log("Seeding skills...");
    const skillsBatch = db.batch();
    const skillCategories = {
        "JavaScript": "Programming", "Python": "Programming", "Java": "Programming",
        "React": "Web", "Node.js": "Web", "SQL": "Database",
        "Machine Learning": "AI", "Figma": "Design", "Agile": "Management"
    };
    for (const skill of allSkills) {
        const ref = db.collection('skills').doc();
        skillsBatch.set(ref, {
            name: skill,
            category: skillCategories[skill] || "Other",
            demandScore: Math.floor(Math.random() * 100),
            relatedSkills: getRandomItems(allSkills.filter(s => s !== skill), 2)
        });
    }
    await skillsBatch.commit();

    // 4. Seed PM Internships
    console.log("Seeding PM Internships...");
    const pmBatch = db.batch();
    const pmCompanies = ["Reliance Industries", "Tata Consultancy Services", "HDFC Bank"];
    for (const comp of pmCompanies) {
        const ref = db.collection('pm_internships').doc();
        pmBatch.set(ref, {
            company: comp,
            logoLetter: comp.charAt(0),
            openRoles: Math.floor(Math.random() * 50) + 10,
            applyLink: "https://pminternship.mca.gov.in/",
            location: "Pan India",
            category: "GOVT SCHEME",
            verified: true,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
    }
    await pmBatch.commit();

    console.log("Database seeded successfully with new schemas!");
}

seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Error seeding database:", error);
        process.exit(1);
    });
