<script>
const music = document.getElementById("music");
let started = false;

document.addEventListener("click", () => {
  if (!started) {
    music.play().catch(e=>console.log(e));
    started = true;
  }
}, { once: true });
</script>
