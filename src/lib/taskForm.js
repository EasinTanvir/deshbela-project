const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function readText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function todayInDhaka() {
  return new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function readTaskForm(formData) {
  const items = [];
  for (const [name, value] of formData.entries()) {
    if (name.startsWith("item_") && typeof value === "string" && value.trim()) {
      items.push({ id: name.slice(5), text: value.trim() });
    }
  }

  return {
    editorId: readText(formData, "editorId"),
    title: readText(formData, "title"),
    description: readText(formData, "description"),
    deadline: readText(formData, "deadline"),
    items,
  };
}

export function checkTask(values, isEdit) {
  const errors = {};
  if (values.title.length < 3 || values.title.length > 120) errors.title = "Please write a title between 3 and 120 letters.";
  if (values.description.length > 2000) errors.description = "Please keep the description under 2000 letters.";
  if (values.items.length === 0) errors.items = "Please add at least one point.";
  else if (values.items.length > 30) errors.items = "Please add 30 points or fewer.";
  else if (values.items.some((item) => item.text.length > 300)) errors.items = "Please keep each point under 300 letters.";

  if (!DATE_PATTERN.test(values.deadline) || Number.isNaN(new Date(values.deadline).getTime())) {
    errors.deadline = "Please choose a deadline.";
  } else if (!isEdit && values.deadline < todayInDhaka()) {
    errors.deadline = "The deadline can not be in the past.";
  }

  return errors;
}
