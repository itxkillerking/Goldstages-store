import fs from 'fs';
import path from 'path';

const filesToUpdate = [
  'src/App.jsx',
  'src/components/Footer.jsx',
  'src/components/CartPage.jsx',
  'src/components/CartDrawer.jsx',
  'src/components/WishlistPage.jsx',
  'src/components/ProductCard.jsx',
  'src/components/ProductDetailsPage.jsx',
  'src/components/CategoriesPage.jsx',
  'src/components/ProfilePage.jsx'
];

filesToUpdate.forEach(file => {
  const fullPath = path.join(process.cwd(), file);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    
    // Simple regex to add loading="lazy" decoding="async" to <img ... >
    // We only replace if loading= isn't already there
    // To be safe, we'll replace `<img ` with `<img loading="lazy" decoding="async" `
    // and then fix `<img loading="lazy" decoding="async" loading="eager"` (which we did in Hero.jsx, but Hero.jsx isn't in filesToUpdate list!)
    const newContent = content.replace(/<img(?!([^>]*?loading=))/g, '<img loading="lazy" decoding="async"');
    
    if (newContent !== content) {
      fs.writeFileSync(fullPath, newContent, 'utf8');
      console.log(`Added lazy loading to ${file}`);
    } else {
      console.log(`No changes needed in ${file}`);
    }
  }
});
