export const getArgValue = (
  flags: string[],
  argv = process.argv,
): string | undefined => {
  let result: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    if (flags.includes(argv[i])) {
      const nextValue = argv[i + 1];
      if (!nextValue || nextValue.startsWith('-')) {
        throw new Error(`Missing value for ${argv[i]}`);
      }
      result = nextValue;
    }
  }

  return result;
};
