import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const otpHmacKey = randomBytes(32).toString("base64url");
const emailRequestIpHmacKey = randomBytes(32).toString("hex");
const outputPath = join(dirname(fileURLToPath(import.meta.url)), "hmac-keys.env");

try {
  writeFileSync(
    outputPath,
    `OTP_HMAC_KEY="${otpHmacKey}"\nEMAIL_REQUEST_IP_HMAC_KEY="${emailRequestIpHmacKey}"\n`,
    { encoding: "utf8", flag: "wx", mode: 0o600 },
  );
  console.log(`Generated HMAC keys in ${outputPath}`);
} catch (error) {
  if (error.code === "EEXIST") {
    console.error(`Refusing to overwrite existing key file: ${outputPath}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
