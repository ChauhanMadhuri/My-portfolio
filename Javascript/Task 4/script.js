
let images = [
    {
        src: "https://plus.unsplash.com/premium_photo-1711434824963-ca894373272e?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        title: "Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600",
        title: "Sea"
    },
    {
        src: "https://images.unsplash.com/photo-1606567595334-d39972c85dbe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        title: "Bird"
    },
    {
        src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
        title: "Tree"
    },
    {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600",
        title: "Mountain"
    },
    {
        src: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        title: "Fish"
    },
    {
        src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600",
        title: "Home"
    }
];

let currentIndex = 0;

function showimg() {
    document.getElementById("slider").src = images[currentIndex].src;

    document.getElementById("imgTitle").innerText = images[currentIndex].title;
}

function previous() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showimg();
}

function next() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showimg();
}
