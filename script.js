const order = {};

document.querySelectorAll('.item').forEach(button => {
    button.addEventListener('click', function() {
        const item = this.getAttribute('data-item');
        const quantity = prompt(`How many ${this.textContent}?`, '1');
        if (quantity !== null && !isNaN(quantity) && parseInt(quantity) > 0) {
            order[item] = parseInt(quantity);
        }
    });
});

document.getElementById('submitOrder').addEventListener('click', function() {
    if (Object.keys(order).length > 0) {
        document.getElementById('orderForm').style.display = 'none';
        document.getElementById('awaiting').style.display = 'block';
    } else {
        alert('No items selected.');
    }
});

document.getElementById('markReady').addEventListener('click', function() {
    document.getElementById('awaiting').style.display = 'none';
    let summary = 'Order Summary:\n';
    for (const [item, qty] of Object.entries(order)) {
        const name = document.querySelector(`[data-item="${item}"]`).textContent;
        summary += `${name}: ${qty}\n`;
    }
    document.getElementById('orderSummary').textContent = summary;
    document.getElementById('orderSummary').style.display = 'block';
    document.getElementById('newOrder').style.display = 'block';
});

document.getElementById('newOrder').addEventListener('click', function() {
    // Reset order
    for (let key in order) {
        delete order[key];
    }
    document.getElementById('orderSummary').style.display = 'none';
    document.getElementById('newOrder').style.display = 'none';
    document.getElementById('orderForm').style.display = 'block';
});