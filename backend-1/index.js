import inquirer from 'inquirer';
import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';

async function generateQRCodeApp() {
    try {
        // 1. Get user input with validation
        const answers = await inquirer.prompt([
            {
                type: 'input',
                name: 'data',
                message: 'Enter the data you want to encode in the QR code:',
                validate: function(input) {
                    if (input.trim().length === 0) {
                        return 'Please enter some data to encode.';
                    }
                    return true;
                }
            },
            {
                type: 'input',
                name: 'filename',
                message: 'Enter a filename to save the data (e.g., mydata.txt):',
                default: 'qr_data.txt',
                validate: function(input) {
                    const invalidChars = /[<>:"/\\|?*]/;
                    if (invalidChars.test(input)) {
                        return 'Please enter a valid filename (no special characters like < > : " / \\ | ? *)';
                    }
                    return true;
                }
            },
        ]);

        const { data, filename } = answers;

        // 2. Generate QR code
        const qrCodeFileName = 'qrcode.png';
        await QRCode.toFile(qrCodeFileName, data, {
            errorCorrectionLevel: 'H'
        });
        console.log(`QR code generated and saved as ${qrCodeFileName}`);

        // 3. Save input data to a text file
        fs.writeFileSync(filename, data, 'utf8');
        console.log(`Input data saved to ${filename}`);

    } catch (error) {
        console.error('An error occurred:', error.message);
    }
}

generateQRCodeApp();