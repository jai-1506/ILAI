
// STORY SCROLL ANIMATIONS

const storyElements = document.querySelectorAll(".reveal");

const storyObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
        }

    });

}, {
    threshold: 0.15
});

storyElements.forEach(element => {
    storyObserver.observe(element);
});


// THALI FOOD ANIMATION

const thali = document.getElementById("thaliStage");
const replayButton = document.getElementById("replayThali");

if (thali) {

    const thaliObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                thali.classList.add("play-food");
                thaliObserver.unobserve(thali);
            }

        });

    }, {
        threshold: 0.3
    });

    thaliObserver.observe(thali);
}


// REPLAY THE FOOD DROPPING

if (replayButton && thali) {

    replayButton.addEventListener("click", () => {

        thali.classList.remove("play-food");

        void thali.offsetWidth;

        thali.classList.add("play-food");

    });

}
