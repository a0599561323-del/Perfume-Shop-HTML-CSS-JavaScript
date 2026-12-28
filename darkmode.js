/* الوضع الليلي */
document.head.insertAdjacentHTML("beforeend", `<style>
  html.dark{color-scheme:dark;--dark:#F7E4E9;--brown:#E7A9BA;--gray:#cdb6bf;--cream:#3d2a33}
  html.dark :is(body,header,section:not(.footer)){background:#171014;color:#F7E4E9}
  html.dark :is(.box,.card,.review .slide,.contact-form,input,select,textarea,.cart-link){background:#251a20}
  html.dark .footer .box{background:none}
  html.dark .card li button{color:#F7E4E9}
  .theme-toggle{font-size:2rem;background:none;border:0;cursor:pointer}
</style>`);

document.querySelector("header").insertAdjacentHTML("beforeend",
  `<button class="theme-toggle" aria-label="تبديل الوضع الليلي"></button>`);

{
  const btn = document.querySelector(".theme-toggle");

  const show = () => {
    const dark = document.documentElement.classList.contains("dark");
    btn.textContent = dark ? "☀️" : "🌙";
  };

  if (localStorage.theme === "dark") document.documentElement.classList.add("dark");
  show();

  btn.onclick = () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.theme = dark ? "dark" : "light";
    show();
  };
}