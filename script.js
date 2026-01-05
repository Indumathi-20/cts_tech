const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const result = document.getElementById("result");

navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => video.srcObject = stream);

function capture() {
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  
}

function uploadCaptured() {
  canvas.toBlob(blob => uploadToCloudinary(blob), "image/jpeg");
}

function uploadManual() {
  const file = document.getElementById("fileInput").files[0];
  if (!file) {
    alert("Select a file");
    return;
  }
  uploadToCloudinary(file);
}

function uploadToCloudinary(file) {
  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "webcam_public");

  fetch("https://api.cloudinary.com/v1_1/dzfxbyoos/oad", {
    method: "POST",
    body: data
  })
  .then(res => res.json())
  .then(res => {
    if (res.error) {
      alert(res.error.message);
      return;
    }

    const url = res.secure_url;

    result.innerHTML = `
      <p>Upload Success ✅</p>
      <a href="${url}" target="_blank">Open Image</a><br><br>
      <button onclick="shareLink('${url}')">Share</button>
      <button onclick="copyLink('${url}')">Copy Link</button>
    `;
  });
}

function shareLink(url) {
  if (navigator.share) {
    navigator.share({ title: "Image", url: url });
  } else {
    copyLink(url);
  }
}

function copyLink(url) {
  navigator.clipboard.writeText(url);
  alert("Public link copied 👍");
}