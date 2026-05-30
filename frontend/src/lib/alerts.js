import Swal from "sweetalert2";

const toastBase = {
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2200,
  timerProgressBar: true,
  background: "#ffffff",
  color: "#0f172a"
};

const dialogBase = {
  background: "#ffffff",
  color: "#0f172a",
  confirmButtonColor: "#6E4598",
  cancelButtonColor: "#64748b"
};

export function showSuccessAlert(title, text = "") {
  return Swal.fire({
    ...toastBase,
    icon: "success",
    title,
    text
  });
}

export function showErrorAlert(title, text = "") {
  return Swal.fire({
    ...toastBase,
    icon: "error",
    title,
    text,
    timer: 3000
  });
}

export function showInfoAlert(title, text = "") {
  return Swal.fire({
    ...toastBase,
    icon: "info",
    title,
    text
  });
}

export function confirmDestructiveAlert(title, text) {
  return Swal.fire({
    ...dialogBase,
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: "Yes, delete it",
    cancelButtonText: "Cancel",
    reverseButtons: true
  });
}
