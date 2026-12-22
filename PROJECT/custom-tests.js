// RO: Adăugați obiectele pentru testele proprii în această listă. Nu modificați tests.js.
// EN: Add objects to this list. Do not change tests.js.
// Operations: binary, hex, signed, parity-even, parity-odd, parse-error.
// For parse-error use expected: 'ERROR'.
// Pentru operația parse-error, folosiți expected: 'ERROR'.
globalThis.CustomTests = [
  {label: 'Example / Exemplu: binary 255', input: 255, operation: 'binary', expected: '11111111'},
  {label: 'S06 boundary: signed 128', input: 128, operation: 'signed', expected: -128},
  {label: 'Even data-one count', input: 3, operation: 'parity-even', expected: 0},
  {label: 'Odd data-one count', input: 7, operation: 'parity-even', expected: 1},
  {label: 'Reject 256', input: '256', operation: 'parse-error', expected: 'ERROR'}
];
