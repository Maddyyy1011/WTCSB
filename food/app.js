// Function to simulate delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Place Order (1s)
function placeOrder(item, time) {
    return new Promise(async (resolve) => {
        await delay(time);
        console.log("Order confirmed:", item);
        resolve("ORDER123");
    });
}

// Assign Rider (2s)
function assignRider(orderId, time) {
    return new Promise(async (resolve) => {
        await delay(time);
        console.log("Rider assigned for:", orderId);
        resolve("RIDER456");
    });
}

// Pickup Order (2s)
function pickupOrder(riderId, time) {
    return new Promise(async (resolve) => {
        await delay(time);
        console.log("On the way with:", riderId);
        resolve("ORDER123");
    });
}

// Deliver Order (3s)
function deliverOrder(orderId, time) {
    return new Promise(async (resolve) => {
        await delay(time);
        console.log("Delivered:", orderId);
        resolve();
    });
}

// Main Function
async function trackOrder() {
    try {
        const orderId = await placeOrder("Pizza", 1000);

        const riderId = await assignRider(orderId, 2000);

        const pickedOrder = await pickupOrder(riderId, 2000);

        await deliverOrder(pickedOrder, 3000);

    } catch (error) {
        console.log("Error:", error);
    } finally {
        console.log("Tracking closed");
    }
}

// Start Tracking
trackOrder();
