import { z, ZodError } from 'zod';

// export function getZodErrorMessages<T>(error: ZodFormattedError<T>): string[] {
//   return Object.values(error)
//     .map(field => {
//       if (Array.isArray(field)) return field;
//       return field?._errors || [];
//     })
//     .flat()
//     .filter(Boolean);
// }

export function getZodFlattenErrorMessages<T>(
  error: ReturnType<ZodError<T>['flatten']>,
): string[] {
  // console.log(error);
  const errors = Object.values(error)
    .map(field => {
      if (Array.isArray(field)) return field;
      return field ? Object.values(field) : [];
    })
    .flat(Infinity)
    .filter(Boolean);

  if (errors.every(item => typeof item === 'string')) {
    return errors;
  }

  return [''];
}

export function getZodIssueErrorMessages(error: z.core.$ZodIssue[]): string[] {
  const errors = error.map(field => field.message);
  return errors;
}
