
const { createDonorActions } = require("./actions");

const donors = [];

const repository = {
    create: async (donor) => {
        const newDonor = { id: String(donors.length + 1), ...donor };
        donors.push(newDonor);
        return newDonor;
    },

    findById: async (id) => {
        return donors.find(donor => donor.id === id) || null;
    },

    setAvailability: async (id, available) => {
        const donor = donors.find(donor => donor.id === id);
        donor.available = available;
        return donor;
    }
};

async function test() {
    const actions = createDonorActions(repository);

    const donor = await actions.registerDonor({
        name: "Test Donor",
        email: "test@example.com",
        phone: "9876543210",
        bloodGroup: "O+",
        location: "Mangaluru"
    });

    console.log("Registered donor:", donor);

    const updated = await actions.toggleAvailability(donor.id);

    console.log("Updated availability:", updated.available);
}

test().catch(console.error);
