"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const fieldClass = "w-full border bg-paper px-3 py-2 text-base text-ink outline-none focus:border-ink in-data-[dashboard]:text-sm";
export function useActionForm({ action, prefix, rules = {}, initialValues = {}, resetOnSuccess = false, reloadOnRedirect = false, refreshOnSuccess = true }) {
  const router = useRouter();
  const [state, setState] = useState({ status: "idle", errors: {}, values: initialValues });
  const [serverErrors, setServerErrors] = useState({});
  const [pending, setPending] = useState(false);
  const form = useForm({ mode: "onChange" });
  const { register, handleSubmit, reset, formState } = form;

  const errors = { ...serverErrors };
  Object.entries(formState.errors).forEach(([name, error]) => {
    if (error && error.message) errors[name] = error.message;
  });

  function clearServerError(name) {
    setServerErrors((current) => {
      if (!current[name]) return current;
      const { [name]: removed, ...rest } = current;
      return rest;
    });
  }

  const values = state.values || {};

  function fieldProps(name, extra = {}) {
    const options = typeof extra === "object" ? extra : {};
    const registered = register(name, rules[name] || options.rule);
    const keepValue = extra !== false && options.keep !== false;
    if (options.bare) {
      return {
        ...registered,
        id: `${prefix}-${name}`,
        onChange: (event) => {
          clearServerError(name);
          return registered.onChange(event);
        },
        "aria-invalid": errors[name] ? true : undefined,
        "aria-describedby": errors[name] ? `${prefix}-${name}-error` : undefined,
      };
    }
    return {
      ...registered,
      id: `${prefix}-${name}`,
      defaultValue: keepValue && !options.plain ? (options.defaultValue ?? values[name] ?? "") : undefined,
      onChange: (event) => {
        clearServerError(name);
        return registered.onChange(event);
      },
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${prefix}-${name}-error` : undefined,
      className: `${options.plain ? "" : fieldClass} ${errors[name] ? "border-brand" : "border-line"}`.trim(),
      ...(typeof extra === "string" ? { autoComplete: extra } : {}),
      ...(options.autoComplete ? { autoComplete: options.autoComplete } : {}),
    };
  }

  async function send(_data, event) {
    const formElement = event.target;
    const submitter = event.nativeEvent && event.nativeEvent.submitter;
    setPending(true);
    try {
      const result = await action(new FormData(formElement, submitter));
      setState((current) => ({ ...current, ...result, errors: result.errors || {} }));
      setServerErrors(result.errors || {});
      if (result.status === "error") {
        toast.error(result.message || "Please check the form and try again.");
        return;
      }
      toast.success(result.message || "Saved.");
      if (resetOnSuccess) formElement.reset();
      if (result.redirectTo && reloadOnRedirect) {
        setTimeout(() => window.location.assign(result.redirectTo), 400);
        return;
      }
      if (result.redirectTo) router.push(result.redirectTo);
      if (refreshOnSuccess) router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  const onSubmit = handleSubmit(send, () => toast.error("Please fix the marked fields."));

  return { state, values, errors, pending, fieldProps, onSubmit, reset, form };
}
