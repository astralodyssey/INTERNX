const admin = require('firebase-admin');

const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: 'internx-8b1cb'
});

const db = admin.firestore();

const companies = [
    "Google", "Microsoft", "Amazon", "Apple", "Meta", "Netflix", "Tesla", "TCS", "Infosys", "Wipro",
    "Cognizant", "Accenture", "IBM", "Oracle", "SAP", "Salesforce", "Adobe", "Intel", "Cisco", "Dell",
    "HP", "Lenovo", "Sony", "Samsung", "LG", "Flipkart", "Amazon India", "Paytm", "Zomato", "Swiggy",
    "Uber", "Ola", "Airbnb", "Booking.com", "MakeMyTrip", "OYO", "Byju's", "Unacademy", "UpGrad", "Vedantu"
];

const roles = [
    "Frontend Developer Intern", "Backend Developer Intern", "Full Stack Intern", "Software Engineering Intern",
    "Data Science Intern", "Machine Learning Intern", "Product Management Intern", "UI/UX Design Intern",
    "Cloud Computing Intern", "Cybersecurity Intern", "DevOps Intern", "Mobile App Dev Intern",
    "Business Analyst Intern", "Marketing Intern", "HR Intern", "Finance Intern", "Sales Intern",
    "Content Writing Intern", "Graphic Design Intern", "Operations Intern"
];

const domains = [
    "Technology", "E-commerce", "Finance", "Healthcare", "Education", "Entertainment", "Automotive",
    "Consulting", "Real Estate", "Travel & Tourism"
];

const locations = [
    "Bangalore", "Hyderabad", "Pune", "Mumbai", "Delhi NCR", "Chennai", "Kolkata", "Remote",
    "San Francisco", "New York", "London", "Berlin", "Singapore", "Dubai", "Sydney", "Toronto"
];

const allSkills = [
    "JavaScript", "Python", "Java", "C++", "React", "Node.js", "SQL", "MongoDB", "AWS", "Docker",
    "Kubernetes", "Machine Learning", "Data Analysis", "Figma", "Agile", "Communication", "Problem Solving",
    "Teamwork", "Leadership", "Project Management", "Marketing", "Sales", "Finance Modeling", "SEO", "Content Creation"
];

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomItems = (arr, count) => {
    const shuffled = arr.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

async function seedDatabase() {
    console.log("Starting database seeding...");
    const collectionRef = db.collection('internships');

    const batchSize = 100;
    let batch = db.batch();
    let count = 0;

    for (let i = 0; i < 500; i++) {
        const docRef = collectionRef.doc();
        const selectedCompany = getRandomItem(companies);
        const internship = {
            company: selectedCompany,
            role: getRandomItem(roles),
            domain: getRandomItem(domains),
            location: getRandomItem(locations),
            skills_required: getRandomItems(allSkills, Math.floor(Math.random() * 4) + 2), // 2 to 5 skills
            apply_link: `https://careers.${selectedCompany.toLowerCase().replace(/[^a-z0-9]/g, "")}.com/internships`,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };

        batch.set(docRef, internship);
        count++;

        if (count % batchSize === 0) {
            await batch.commit();
            console.log(`Committed ${count} records...`);
            batch = db.batch();
        }
    }

    if (count % batchSize !== 0) {
        await batch.commit();
        console.log(`Committed ${count} records...`);
    }

    console.log("Database seeded successfully with 500 records!");
}

seedDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Error seeding database:", error);
        process.exit(1);
    });
