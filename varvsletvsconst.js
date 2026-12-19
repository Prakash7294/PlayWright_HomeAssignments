const browserVersion = "Chrome";

function getBrowserVersion(globalBrowserVersion) {
  let browserVersion;

  if (globalBrowserVersion === "Chrome") {
    browserVersion = "Chrome";
  } else {
    browserVersion = "Firefox";
  }
  
  console.log(browserVersion);
}

getBrowserVersion(browserVersion);