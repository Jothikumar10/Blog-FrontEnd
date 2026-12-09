
import { AlertTriangle, X, Trash2 } from "lucide-react";

const DeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  blogTitle,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        className="bg-white w-full max-w-md rounded-3xl p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="flex justify-between items-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center">
            <AlertTriangle className="text-red-500" size={25} />
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <h2
          id="delete-title"
          className="text-2xl font-bold"
        >
          Delete this blog?
        </h2>

        <p className="text-gray-500 text-sm leading-6 mt-3">
          Are you sure you want to delete
          {" "}
          <span className="font-semibold text-gray-800">
            "{blogTitle}"
          </span>
          ? This action cannot be undone.
        </p>

        <div className="flex gap-3 mt-8">

          <button
            onClick={onClose}
            className="flex-1 px-5 py-3 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 px-5 py-3 rounded-xl bg-red-500 text-white font-semibold flex items-center justify-center gap-2 hover:bg-red-600 transition"
          >
            <Trash2 size={17} />
            Delete
          </button>

        </div>

      </div>
    </div>
  );
};

export default DeleteModal;
