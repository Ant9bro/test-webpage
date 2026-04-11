const miVideo = document.querySelector("h1");
let botonCambiarVideo = document.querySelector("button")
function establecerVideo() {
    let miVideo = prompt("URL del video:");
    localStorage.setItem("video", miVideo)
    miVideo.textContent = miVideo;
}
if (!localStorage.getItem("nombre")) {
    establecerVideo()
} else {
    let videoAlmacenado = localStorage.getItem("video");
    miVideo.textContent = videoAlmacenado;
}
botonCambiarVideo.onclick = function () {
    establecerVideo();
};