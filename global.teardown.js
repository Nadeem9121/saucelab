import fs from "fs";

async function globalTeardown(params) {
  const authFile = "auth/user.json";
  if (fs.existsSync(authFile)) {
    fs.unlinkSync(authFile);
    console.log("auth/user.json deleted");
  } else {
    console.log("auth/user.json not found");
  }
}

export default globalTeardown;
