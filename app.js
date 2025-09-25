
function generateQR() {
  const qrText = document.getElementById("qrText").value.trim();
  const qrImage = document.getElementById("qrImage");
  const downloadBtn = document.getElementById("downloadBtn");

  if (qrText === "") {
    alert("Please enter some text or URL");
    return;
  }

  const apiURL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrText)}`;

  qrImage.src = apiURL;
  qrImage.style.display = "block";

  // Enable download button after image loads
  qrImage.onload = () => {
    downloadBtn.href = apiURL;
    downloadBtn.style.display = "inline-block";
  };
}
