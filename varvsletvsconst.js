// const is module-wide in this script and is not reassigned.
const browserVersion = 'Chrome';

function getBrowserVersion(globalBrowserVersion) {
  // let creates a function-scoped variable that shadows the global const.
  let browserVersion;

  if (globalBrowserVersion === 'Chrome') {
    browserVersion = 'Chrome';
  } else {
    browserVersion = 'Firefox';
  }

  console.log('Local browserVersion:', browserVersion);
}

getBrowserVersion(browserVersion);

// var ignores block scope, while let is limited to this if block.
if (true) {
  var varExample = 1;
  let letExample = 2;

  console.log('varExample inside block:', varExample);
  console.log('letExample inside block:', letExample);
}

console.log('varExample outside block:', varExample);
// console.log('letExample outside block:', letExample); // ReferenceError: letExample is not defined