// Plate number formatting: the four-digit zero-padded string printed in the header.
export function plateNumber(index) {
  return String(index + 1).padStart(4, '0');
}
