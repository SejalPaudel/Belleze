import { deleteMyAccountApi } from "../services/api";

const deleteAccount = async () => {
  const confirmDelete = window.confirm(
    "Do you want to delete your account?"
  );

  if (!confirmDelete) return;

  try {
    await deleteMyAccountApi();

    localStorage.removeItem("token");
    alert("Account deleted permanently");
    window.location.href = "/login";
  } catch (err) {
    alert("Error deleting account");
  }
};

export default deleteAccount;
