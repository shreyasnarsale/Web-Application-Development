/* script.js - Simple interactions for Marathi menu */
// Wait for jQuery Mobile to initialize
$(document).on('pagecreate', function(){
  // Attach click handler for all Order Now buttons
  $('.order-btn').on('click', function(e){
    e.preventDefault();
    var dish = $(this).data('dish') || 'Dish';
    var price = $(this).data('price') || '0';
    var confirmed = confirm('Confirm order for ' + dish + ' (₹' + price + ')?');
    if(confirmed){
      // Simple confirmation alert and simulated order action
      alert('Thank you! Your order for ' + dish + ' has been placed.');
      // In real app: send AJAX request to backend here
    }
  });

  // Enhance card links with a small ripple using CSS class toggle (optional)
  $('.card-link').on('touchstart mousedown', function(){
    $(this).closest('.card').addClass('pressed');
  }).on('touchend mouseup mouseleave', function(){
    $(this).closest('.card').removeClass('pressed');
  });
});

// For non-jQuery Mobile navigation: fallback behavior (not necessary here)
// This keeps code beginner-friendly and easy to extend later.
