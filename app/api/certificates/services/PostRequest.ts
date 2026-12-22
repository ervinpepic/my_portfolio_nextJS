import { validationSchema } from "@/app/certificates/components/forms/validators/YupValidationSchema";
import { Certificate } from "@/app/certificates/types/Certificate";
import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { ValidationError } from "yup";

export const useDataPosting = () => {
  const API_ENDPOINT = "/api/certificates";

  const [isCreatePostLoading, setIsCreatePostLoading] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showErrorToast, setShowErrorToast] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerToast = useCallback((type: "success" | "error") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setShowSuccessToast(type === "success");
    setShowErrorToast(type === "error");

    toastTimerRef.current = setTimeout(() => {
      setShowSuccessToast(false);
      setShowErrorToast(false);
    }, 4000);
  }, []);

  const addCertificate = useCallback(
    async (newCertificate: Certificate): Promise<boolean> => {
      setIsCreatePostLoading(true);

      try {
        await validationSchema.validate(newCertificate, { abortEarly: false });

        const { status } = await axios.post(API_ENDPOINT, newCertificate);

        if (status === 200 || status === 201) {
          triggerToast("success");
          return true;
        }

        console.error(`Unexpected status code: ${status}`);
        triggerToast("error");
        return false;
      } catch (error: unknown) {
        if (error instanceof ValidationError) {
          console.error("Validation failed:", error.errors);
        } else {
          console.error("Post error:", error);
        }
        triggerToast("error");
        return false;
      } finally {
        setIsCreatePostLoading(false);
      }
    },
    [triggerToast]
  );

  return {
    addCertificate,
    isCreatePostLoading,
    showSuccessToast,
    setShowSuccessToast,
    showErrorToast,
    setShowErrorToast,
  };
};