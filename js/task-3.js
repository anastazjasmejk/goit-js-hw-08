const input = document.querySelector('#name-input');
const output = document.querySelector('#name-output');

input.addEventListener('input', event => {
  const value = event.currentTarget.value.trim();
  output.textContent = value || 'Anonymous';
});


// class StringBuilder {
//   #value;
//   constructor(initialValue) {
//     this.#value = initialValue;
//   }
//   getValue() {
//     return this.#value;
//   }
//   padEnd(str) {
//     this.#value = this.#value + str;
//   }
//   padStart(str) {
//     this.#value = str + this.#value;
//   }
//   padBoth(str) {
//     this.#value = str + this.#value + str;
//   }
// }

// const builder = new StringBuilder('.');
// console.log(builder.getValue()); // "."

// builder.padStart('^');
// console.log(builder.getValue()); // "^."

// builder.padEnd('^');
// console.log(builder.getValue()); // "^.^"

// builder.padBoth('=');
// console.log(builder.getValue()); // "=^.^="  