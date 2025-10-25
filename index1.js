function calculateTotal(items) {
    console.log('Items received:', items); // Debug print
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        console.log(`Processing item ${i}:`, items[i]); // Debug print
        total += items[i].price * items[i].quantity;
    }
    console.log('Final total:', total); // Debug print
    return total;
}