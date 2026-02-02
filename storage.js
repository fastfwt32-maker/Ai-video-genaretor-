/**
 * STORAGE MANAGER (Cloud-Ready)
 * File: storage.js
 */
const AWS = require('aws-sdk');

const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY
});

exports.uploadToCloud = async (localPath, fileName) => {
    const fileContent = fs.readFileSync(localPath);
    const params = {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: fileName,
        Body: fileContent,
        ACL: 'public-read'
    };

    return s3.upload(params).promise();
};
