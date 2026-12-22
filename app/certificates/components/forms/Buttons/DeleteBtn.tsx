import { CiTrash } from "react-icons/ci";

const DeleteBtn = ({
  loading,
  deleteFunction,
}: {
  loading: boolean;
  deleteFunction: () => void;
}) => {
  return (
    <button
      onClick={deleteFunction}
      disabled={loading}
      aria-label="Delete certificate"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gh-border bg-gh-bg text-gh-muted transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-dashed border-red-400" />
      ) : (
        <CiTrash className="text-base" />
      )}
    </button>
  );
};

export default DeleteBtn;
