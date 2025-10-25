// DOM events
button.addEventListener('click', handleClick);

// Custom events
const event = new CustomEvent('userLogin', { 
    detail: { username: 'john_doe' } 
});
element.dispatchEvent(event);