import { useState, useCallback, useRef, useEffect } from "react";
import axios from "axios";

export const useDataDeleting = () => {
  const [forceRefetch, setForceRefetch] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showErrorToast, setShowErrorToast] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerToast = useCallback((setToastFn: (value: boolean) => void) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setShowSuccessToast(false);
    setShowErrorToast(false);
    setToastFn(true);
    toastTimerRef.current = setTimeout(() => setToastFn(false), 4000);
  }, []);

  const handleDelete = useCallback(
    async (schoolName: string, certificateTitle: string) => {
      const API_ENDPOINT = `/api/certificates/${encodeURIComponent(
        schoolName
      )}/${encodeURIComponent(certificateTitle)}`;

      try {
        setDeleteLoading(true);
        const response = await axios.delete(API_ENDPOINT);

        if (response.status === 200) {
          triggerToast(setShowSuccessToast);
          setForceRefetch((prev) => !prev);
        } else {
          triggerToast(setShowErrorToast);
        }
      } catch (error) {
        console.error("Error during delete operation:", error);
        triggerToast(setShowErrorToast);
      } finally {
        setDeleteLoading(false);
      }
    },
    [triggerToast]
  );

  return {
    handleDelete,
    forceRefetch,
    showSuccessToast,
    setShowSuccessToast,
    deleteLoading,
    showErrorToast,
    setShowErrorToast,
  };
};