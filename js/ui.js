export function setText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}

export function getInputValue(id) {
  const element = document.getElementById(id);
  return element ? element.value.trim() : "";
}

export function clearInput(id) {
  const element = document.getElementById(id);
  if (element) {
    element.value = "";
  }
}

export function setLoading(isLoading, message = "Laddar...") {
  const spinner = document.getElementById("statusSpinner");
  const statusMessage = document.getElementById("statusMessage");
  const appStateStat = document.getElementById("appStateStat");

  if (isLoading) {
    if (spinner) spinner.classList.remove("hidden");
    if (statusMessage) statusMessage.textContent = message;
    if (appStateStat) appStateStat.textContent = "Arbetar...";
  } else {
    if (spinner) spinner.classList.add("hidden");
    if (appStateStat) appStateStat.textContent = "Redo";
  }
}

export function setStatus(message, type = "success") {
  const statusBox = document.getElementById("statusBox");
  const statusMessage = document.getElementById("statusMessage");

  if (statusBox) {
    statusBox.classList.remove("success", "error", "warning");
    statusBox.classList.add(type);
  }

  if (statusMessage) {
    statusMessage.textContent = message;
  }
}

export function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");

  if (!container) {
    console.warn("toastContainer saknas i HTML.");
    return;
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
