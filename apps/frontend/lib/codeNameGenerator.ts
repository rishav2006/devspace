interface CodenameOptions {
  includeNumbers?: boolean;
  includeWord?: boolean;
  numberLength?: number;
}

const CODE_WORDS = [
  'Falcon', 'Shadow', 'Phoenix', 'Titan', 'Viper', 'Nova',
  'Blaze', 'Storm', 'Raven', 'Cobra', 'Lynx', 'Orion',
  'Echo', 'Zenith', 'Specter', 'Comet', 'Vortex', 'Hawk',
  'Griffin', 'Dragon', 'Panther', 'Onyx', 'Quasar', 'Rogue',
];

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

function cleanLetters(s: string): string {
  return s.replace(/[^a-zA-Z]/g, '');
}

export function generateCodename(
  fullName: string,
  options: CodenameOptions = {}
): string {
  const {
    includeNumbers = true,
    includeWord = true,
    numberLength = 4,
  } = options;

  const parts = fullName.trim().split(/\s+/).filter(Boolean);

  if (parts.length < 2) {
    throw new Error('Name must contain at least a first and a last name.');
  }

  const firstRaw = parts[0];
  const lastRaw = parts[parts.length - 1];
  const middleRaw = parts.length > 2 ? parts.slice(1, -1).join('') : '';

  const first = cleanLetters(firstRaw);
  const middle = cleanLetters(middleRaw);
  const last = cleanLetters(lastRaw);

  if (!first || !last) {
    throw new Error('First and last name must contain letters.');
  }

  const firstPart = capitalize(first.slice(0, 3));
  const middlePart = middle ? capitalize(middle.slice(0, 2)) : '';
  const lastPart = capitalize(last.slice(-3));

  let codename = `${firstPart}${middlePart}${lastPart}`;

  if (includeWord) {
    const word = CODE_WORDS[Math.floor(Math.random() * CODE_WORDS.length)];
    codename += word;
  }

  if (includeNumbers) {
    const max = Math.pow(10, numberLength);
    const num = Math.floor(Math.random() * max)
      .toString()
      .padStart(numberLength, '0');
    codename += num;
  }

  return codename;
}