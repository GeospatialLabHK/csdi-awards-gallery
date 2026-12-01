// Listen to button clicks
document.querySelectorAll(".read-more-button").forEach(button => {
    button.addEventListener("click", function(event) {
        event.preventDefault();
        const url = this.getAttribute("data-link");
        showIframe(url);
    });
});

function showIframe(url) {
    var iframeContainer = document.getElementById('iframe-container');
    var iframe = iframeContainer.querySelector('iframe');
    iframe.src = url;
    
    // Show the dark overlay
    var overlay = document.getElementById('overlay');
    overlay.style.display = 'block';
    gsap.to(overlay, { opacity: 1, duration: 1.8 });
    
    iframeContainer.style.display = 'flex';

    // GSAP animation to smoothly expand only the iframe
    gsap.fromTo(iframe, 
        { opacity: 0, scale: 0.1 }, 
        { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }
    );

    document.querySelector('.cards-container').classList.add('blur-background');
}

function hideIframe() {
    var iframe = document.getElementById('iframe-container').querySelector('iframe');
    
    // Hide the dark overlay
    var overlay = document.getElementById('overlay');
    gsap.to(overlay, {
        opacity: 0, duration: 1.8, onComplete: function() {
            overlay.style.display = 'none';
        }
    });
    
    // GSAP animation to smoothly hide the iframe
    gsap.to(iframe, {
        opacity: 0, scale: 0.7, duration: 1.5, ease: "power2.in",
        onComplete: function() {
            document.getElementById('iframe-container').style.display = 'none';
            document.querySelector('.cards-container').classList.remove('blur-background');
        }
    });
}

// Adding event listener to the <p> element inside #iframe-container to close the iframe when the message is clicked
document.querySelector('#iframe-container p1').addEventListener('click', function() {
    hideIframe();
});

// Adding event listener to the iframe-container to close the iframe when the background area is clicked
document.getElementById('iframe-container').addEventListener('click', function(event) {
    if (event.target === event.currentTarget) {
        hideIframe();
    }
});
