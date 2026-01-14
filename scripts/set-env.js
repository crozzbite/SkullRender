const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, '../src/environments/environment.ts');

const envConfigFile = `export const environment = {
  production: true,
  emailJS: {
    serviceID: '${process.env.EMAILJS_SERVICE_ID}',
    adminTemplateID: '${process.env.EMAILJS_ADMIN_TEMPLATE_ID}',
    clientTemplateID: '${process.env.EMAILJS_CLIENT_TEMPLATE_ID}',
    publicKey: '${process.env.EMAILJS_PUBLIC_KEY}'
  }
};
`;

console.log('Generating environment.ts file...');

// Ensure the directory exists
const targetDir = path.dirname(targetPath);
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
  console.log(`Created directory: ${targetDir}`);
}

fs.writeFileSync(targetPath, envConfigFile);
console.log(`Environment file generated correctly at ${targetPath}`);
