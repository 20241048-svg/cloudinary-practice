const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const statusText = document.getElementById("status");
const previewDiv = document.getElementById("preview");
const loader = document.getElementById("loader");

const cloudName = "dr16zjtpb";
const uploadPreset = "present5C";

uploadBtn.addEventListener("click", function () {

  const file = fileInput.files[0];

  if (!file) {
    statusText.textContent = "Selecciona una imagen.";
    statusText.className = "error";
    return;
  }

  if (!file.type.startsWith("image/")) {
    statusText.textContent = "Solo se permiten imágenes.";
    statusText.className = "error";
    return;
  }

  uploadBtn.disabled = true;
  loader.style.display = "block";
  statusText.textContent = "Subiendo...";
  statusText.className = "";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("Error en la subida.");
    }
    return response.json();
  })
  .then(data => {
    statusText.textContent = "Imagen subida correctamente.";
    statusText.className = "success";
    previewDiv.innerHTML = `<img src="${data.secure_url}" alt="Imagen subida">`;
  })
  .catch(error => {
    console.error(error);
    statusText.textContent = "Error al subir la imagen.";
    statusText.className = "error";
  })
  .finally(() => {
    uploadBtn.disabled = false;
    loader.style.display = "none";
  });

});
