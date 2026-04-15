fetch('/api/status')
  .then(res => res.json())
  .then(data => {
    document.getElementById("status").innerText = data.status;
    document.getElementById("time").innerText = data.time;
  });
