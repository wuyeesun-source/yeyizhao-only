import imagemin from 'imagemin';
import imageminMozjpeg from 'imagemin-mozjpeg';
import imageminPngquant from 'imagemin-pngquant';
import fs from 'fs';
import path from 'path';

const imageExtensions = ['.jpg', '.jpeg', '.png'];

async function compressImages(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    
    if (file.isDirectory()) {
      await compressImages(fullPath);
    } else if (file.isFile() && imageExtensions.includes(path.extname(file.name).toLowerCase())) {
      console.log(`Compressing: ${fullPath}`);
      
      try {
        const compressed = await imagemin([fullPath], {
          destination: path.dirname(fullPath),
          plugins: [
            imageminMozjpeg({ quality: 70 }),
            imageminPngquant({ quality: [0.6, 0.8] })
          ]
        });
        
        const originalSize = fs.statSync(fullPath).size;
        const compressedSize = fs.statSync(compressed[0].destinationPath).size;
        const savedSize = originalSize - compressedSize;
        const savedPercent = ((savedSize / originalSize) * 100).toFixed(1);
        
        console.log(`✓ Compressed: ${file.name}`);
        console.log(`  Original: ${(originalSize / 1024 / 1024).toFixed(2)}MB`);
        console.log(`  Compressed: ${(compressedSize / 1024 / 1024).toFixed(2)}MB`);
        console.log(`  Saved: ${(savedSize / 1024 / 1024).toFixed(2)}MB (${savedPercent}%)`);
        console.log('');
      } catch (error) {
        console.error(`❌ Error compressing ${file.name}:`, error.message);
        console.log('');
      }
    }
  }
}

async function main() {
  console.log('=== Image Compression Started ===');
  console.log('');
  
  const imagesDir = 'public/images';
  await compressImages(imagesDir);
  
  console.log('=== Image Compression Completed ===');
}

main();
