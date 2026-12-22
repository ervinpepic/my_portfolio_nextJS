const ToastMessage = ({
  formName,
  messageType,
  successMessage = "Operation successful.",
  errorMessage = "Operation failed.",
  onClose,
}: {
  formName: string;
  messageType: "success" | "danger";
  successMessage?: string;
  errorMessage?: string;
  onClose: () => void;
}) => {
  const getMessage = () => {
    if (formName === "create" || formName === "delete") {
      return messageType === "success" ? successMessage : errorMessage;
    }
    return "";
  };

  const isSuccess = messageType === "success";

  return (
    <div
      className={`fixed right-5 top-5 z-50 max-w-sm rounded-2xl border p-4 shadow-xl backdrop-blur ${
        isSuccess
          ? "border-emerald-500/30 bg-gh-surface/95 text-gh-text"
          : "border-red-500/30 bg-gh-surface/95 text-gh-text"
      }`}
      role="alert"
    >
      <div className="flex items-start gap-3 pr-6">
        <span
          className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
            isSuccess ? "bg-emerald-400" : "bg-red-400"
          }`}
        />
        <div>
          <p className="text-xs font-semibold text-gh-text">
            Notification Center
          </p>
          <p className="mt-0.5 text-xs text-gh-muted">{getMessage()}</p>
        </div>
        <button
          type="button"
          aria-label="Close notification"
          className="absolute right-3 top-2.5 text-lg leading-none text-gh-muted transition hover:text-gh-text"
          onClick={onClose}
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default ToastMessage;
