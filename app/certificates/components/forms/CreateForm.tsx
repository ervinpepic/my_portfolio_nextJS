"use client";
import { useDataPosting } from "@/app/api/certificates/services/PostRequest";
import { useFormik } from "formik";
import SubmitBtn from "./Buttons/SubmitBtn";
import ToastMessage from "./ToastMessage";
import { formFields } from "./FormFields";
import { formClass } from "./styles/FormSyles";
import { validationSchema } from "./validators/YupValidationSchema";

const CreateForm = () => {
  const {
    addCertificate,
    isCreatePostLoading,
    showSuccessToast,
    setShowSuccessToast,
    showErrorToast,
    setShowErrorToast,
  } = useDataPosting();

  const formik = useFormik({
    initialValues: {
      schoolName: "",
      title: "",
      subtitle: "",
      description: "",
      url: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      const created = await addCertificate(values);
      if (created) {
        formik.resetForm();
      }
    },
  });

  const {
    errors,
    touched,
    values,
    handleChange,
    handleBlur,
    handleSubmit,
  } = formik;
  const { labelClass, initClass, errorClass } = formClass;

  return (
    <>
      {showSuccessToast && (
        <ToastMessage
          formName="create"
          messageType="success"
          successMessage="Certificate created successfully."
          onClose={() => setShowSuccessToast(false)}
        />
      )}
      {showErrorToast && (
        <ToastMessage
          formName="create"
          messageType="danger"
          errorMessage="There was an error while creating the certificate."
          onClose={() => setShowErrorToast(false)}
        />
      )}
      <form
        onSubmit={handleSubmit}
        method="POST"
        className="mt-8 grid gap-5 md:grid-cols-2"
      >
        {formFields.map((field) => {
          const fieldName = field.name as keyof typeof values;
          const hasError = Boolean(errors[fieldName] && touched[fieldName]);

          return (
            <div
              key={field.name}
              className={field.name === "url" ? "md:col-span-2" : ""}
            >
              <label htmlFor={field.name} className={labelClass}>
                {field.label}
              </label>
              <input
                id={field.name}
                type={field.type}
                name={field.name}
                value={values[fieldName]}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={field.placeholder}
                autoComplete="on"
                className={`${initClass} ${hasError ? errorClass : ""}`}
              />
              {hasError && (
                <span className="mt-1.5 block text-xs text-red-400">
                  {errors[fieldName]}
                </span>
              )}
            </div>
          );
        })}
        <div className="mt-2 md:col-span-2">
          <SubmitBtn
            loading={isCreatePostLoading}
            errors={errors}
            touched={touched}
          />
        </div>
      </form>
    </>
  );
};

export default CreateForm;