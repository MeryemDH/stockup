/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const RULES = [
  (pw: string) => pw.length >= 8,
  (pw: string) => /[A-Z]/.test(pw),
  (pw: string) => /[0-9]/.test(pw),
  (pw: string) => /[^A-Za-z0-9]/.test(pw)
];

const STRENGTH_COLOR = (count: number) => {
  if (count <= 1) return 'bg-(--destructive)';
  if (count <= 2) return 'bg-(--warning)';
  return 'bg-(--success)';
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

type PasswordStrengthBarProps = {
  password: string;
};

export function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
  const results = RULES.map((rule) => rule(password));
  const count = results.filter(Boolean).length;
  const color = STRENGTH_COLOR(count);

  return (
    <div className="flex gap-1 mt-1">
      {results.map((met, i) => (
        <div
          key={i}
          className={`h-1.5 flex-1 rounded-full ${met ? color : 'bg-(--muted)'}`}
        />
      ))}
    </div>
  );
}
