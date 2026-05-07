$(document).on('pagecreate', '#feedbackPage', function () {
    const form = $('#feedbackForm');
    const messageBox = $('#message');
    const recommendSwitch = $('#recommend');

    function showMessage(text, type) {
        messageBox.html('<div class="' + type + '">' + text + '</div>');
    }

    // Show a quick interaction note when the flipswitch changes.
    recommendSwitch.on('change', function () {
        const label = $(this).val() === 'yes' ? 'enabled' : 'disabled';
        console.log('Recommendation switch is ' + label + '.');
    });

    form.on('submit', function (event) {
        event.preventDefault();
        messageBox.empty();

        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const mobile = $('#mobile').val().trim();
        const rating = $('#rating').val();
        const feedback = $('#feedback').val().trim();
        const mobilePattern = /^[0-9]{10}$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !mobile || !rating || !feedback) {
            showMessage('Please fill in all required fields before submitting.', 'error');
            return;
        }

        if (!emailPattern.test(email)) {
            showMessage('Enter a valid email address.', 'error');
            return;
        }

        if (!mobilePattern.test(mobile)) {
            showMessage('Enter a valid 10-digit mobile number.', 'error');
            return;
        }

        const recommendValue = recommendSwitch.val() === 'yes' ? 'Yes' : 'No';

        showMessage(
            'Thank you, ' + name + '! Your feedback has been submitted successfully. Recommendation: ' + recommendValue + '.',
            'success'
        );

        form[0].reset();
        recommendSwitch.val('no').flipswitch('refresh');
    });
});
