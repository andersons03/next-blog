import { styleText } from 'util';

export function logColor(...msg: (string | number)[]) {
  const messages = msg.map(message => `${message}`).join(' ');
  console.log(styleText(['bgBlue', 'white'], '[DEV]'), messages);
}
