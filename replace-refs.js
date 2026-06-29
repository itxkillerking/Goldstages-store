import fs from 'fs';
import path from 'path';

const filesToUpdate = [
  'src/data/productsData.js',
  'src/components/Hero.jsx',
  'src/App.jsx',
  'src/components/Footer.jsx',
  'src/components/CartPage.jsx',
  'src/components/CartDrawer.jsx',
  'src/components/WishlistPage.jsx',
  'src/components/ProductCard.jsx',
  'src/components/ProductDetailsPage.jsx'
];

filesToUpdate.forEach(file => {
  const fullPath = path.join(process.cwd(), file);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    // Replace .jpg, .jpeg, .png with .webp but ONLY for local paths starting with /
    // For productsData.js, the paths are like "/knives/WhatsApp Image 2026-05-25 at 7.47.58 PM.jpeg"
    // Also Hero.jsx has "/hero-section-image/fifa-world-cup-pic.png"
    // Let's just blindly replace .jpg", .jpeg", .png", .jpg', .jpeg', .png' with .webp
    // Because we know we only have local images.
    const newContent = content.replace(/\.(jpg|jpeg|png)(['"])/gi, '.webp$2');
    if (newContent !== content) {
      fs.writeFileSync(fullPath, newContent, 'utf8');
      console.log(`Updated references in ${file}`);
    } else {
      console.log(`No changes needed in ${file}`);
    }
  }
});
