// Highlight the current page in the navigation bar
document.addEventListener('DOMContentLoaded', function () {
    var currentPage = window.location.pathname.split('/').pop();
    if (currentPage === '' || currentPage === '/') {
        currentPage = 'index.html';
    }
    var links = document.querySelectorAll('nav ul li a');
    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        if (href.endsWith(currentPage)) {
            links[i].classList.add('active');
        }
    }
});
