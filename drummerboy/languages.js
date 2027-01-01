const picker = document.querySelector(".language select");
picker.onchange = () => {
  const target = new URL(picker.value, location.href);
  target.hash = location.hash;
  location.assign(target);
};
