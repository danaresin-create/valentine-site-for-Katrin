const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
  const maxX = window.innerWidth - noBtn.offsetWidth - 20;
  const maxY = window.innerHeight - noBtn.offsetHeight - 20;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
});

function sayYes() {
  document.body.innerHTML = `
    <div style="
      margin: 0;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: white;
      font-family: Poppins, sans-serif;
      text-align: center;
      flex-direction: column;
    ">
      <img src="https://media.tenor.com/3h8J8kW8lTkAAAAC/cute-bear.gif" style="max-width:250px; border-radius:12px;" />
      <h1 style="font-size: 3rem;">Еще бы не навсегда с таким красавчиком!)</h1>
    </div>
  `;
}
