const fs = require('fs');
const dotenv = require('dotenv');

dotenv.config();

const targetPath = './src/environments/environment.ts';
const envConfigFile = `
export const environment = {
  production: true,
  clientId: '${process.env['CLIENT_ID']}',
  clientSecret: '${process.env['CLIENT_SECRET']}',
  apiUrl: '${process.env['API_URL']}'
};
`;

fs.writeFile(targetPath, envConfigFile, function (err) {
  if (err) {
    console.log(err);
  } else {
    console.log(`Output generated at ${targetPath}`);
  }
});

const targetDevPath = './src/environments/environment.development.ts';
const envDevConfigFile = `
export const environment = {
  production: false,
  clientId: '${process.env['CLIENT_ID']}',
  clientSecret: '${process.env['CLIENT_SECRET']}',
  apiUrl: '${process.env['API_URL']}'
};
`;

fs.writeFile(targetDevPath, envDevConfigFile, function (err) {
  if (err) {
    console.log(err);
  } else {
    console.log(`Output generated at ${targetDevPath}`);
  }
});
