/**
 * Puts the server's field messages on the matching inputs of a react-hook-form form.
 * Returns true when at least one input got a message. If false, show `error.message` instead.
 */
export function showFieldErrors(error, form) {
  const values = form.getValues();
  const known = Object.entries(error.fields ?? {}).filter(([name]) => name.split(".")[0] in values);
  known.forEach(([name, message], index) => {
    form.setError(name, { type: "server", message }, { shouldFocus: index === 0 });
  });
  return known.length > 0;
}
