/** Holds the place of a form while the server checks the session. */
export function AuthFormSkeleton({ fields }) {
  return (
    <div role="status" className="mx-auto w-full max-w-md animate-pulse motion-reduce:animate-none">
      <span className="sr-only">Loading</span>
      <div className="h-10 w-56 rounded-lg bg-muted" />
      <div className="mt-8 grid gap-5">
        {Array.from({ length: fields }, (_, index) => (
          <div key={index} className="grid gap-2">
            <div className="h-6 w-24 rounded-lg bg-muted" />
            <div className="h-11 rounded-lg bg-muted" />
          </div>
        ))}
        <div className="h-11 rounded-lg bg-muted" />
      </div>
    </div>
  );
}
