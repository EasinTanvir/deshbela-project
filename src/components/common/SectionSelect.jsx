import FormField from "@/components/common/FormField";

export default function SectionSelect({ sections, fieldProps, error }) {
  return (
    <FormField id="article-categoryId" label="Section" error={error}>
      <select {...fieldProps("categoryId")}>
        <option value="">Choose a section</option>
        {sections.map((section) => (
          <optgroup key={section.id} label={section.name}>
            <option value={section.id}>{section.name}</option>
            {section.children.map((child) => (
              <option key={child.id} value={child.id}>
                {child.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <p id="article-categoryId-hint" className="mt-1 text-xs text-muted">
        Where the story appears on the site.
      </p>
    </FormField>
  );
}
