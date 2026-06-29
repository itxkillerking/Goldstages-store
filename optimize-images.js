import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.join(process.cwd(), 'public');
const reportFile = path.join(process.cwd(), 'image-conversion-report.json');

const report = {
  totalOriginalSize: 0,
  totalWebpSize: 0,
  filesProcessed: [],
  filesFailed: []
};

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, "/", file));
    }
  });

  return arrayOfFiles;
}

async function processImages() {
  const allFiles = getAllFiles(publicDir);
  const imageFiles = allFiles.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ext === '.jpg' || ext === '.jpeg' || ext === '.png';
  });

  console.log(`Found ${imageFiles.length} image files to process.`);

  for (const file of imageFiles) {
    const ext = path.extname(file);
    const webpPath = file.replace(new RegExp(`${ext}$`, 'i'), '.webp');
    
    try {
      const statsOriginal = fs.statSync(file);
      report.totalOriginalSize += statsOriginal.size;

      await sharp(file)
        .webp({ quality: 80 })
        .toFile(webpPath);

      const statsWebp = fs.statSync(webpPath);
      report.totalWebpSize += statsWebp.size;

      report.filesProcessed.push({
        original: file.replace(process.cwd(), ''),
        webp: webpPath.replace(process.cwd(), ''),
        originalSize: statsOriginal.size,
        webpSize: statsWebp.size
      });
      console.log(`Successfully processed: ${path.basename(file)} -> ${path.basename(webpPath)}`);
    } catch (err) {
      console.error(`Failed to process ${file}:`, err);
      report.filesFailed.push(file);
    }
  }

  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
  console.log(`\nConversion complete!`);
  console.log(`Original Total Size: ${(report.totalOriginalSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`WebP Total Size: ${(report.totalWebpSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Savings: ${((report.totalOriginalSize - report.totalWebpSize) / 1024 / 1024).toFixed(2)} MB`);
}

processImages();
