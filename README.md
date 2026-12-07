# MDS Visuals
A responsive, static photography site. MDS Visuals is the selected brand name; check trademark, business-name and domain availability before using it commercially.

## Customize
- Edit index.html to change the name, location, about section, services and pricing. Prices are deliberately listed as custom quotes until you choose actual rates.
- Edit the config at the top of script.js to add a business email and full Instagram/Facebook URLs. Social links remain hidden until configured. The inquiry form opens an email draft; it does not send mail directly or store submissions. A real form backend is needed for direct submissions.
- Add your own photos to images/ with these exact filenames: hero.jpg, sports.jpg, portraits.jpg, automotive.jpg, seniors.jpg, about.jpg. The site uses abstract placeholders until your photos are added. Only publish photos you have permission to use, especially photos of minors. Add more portfolio cards by duplicating an article in index.html and updating its image path/category. Add appropriate text descriptions for your photos.
- Review all business claims and service descriptions before publishing. Avoid posting private personal contact details.

## Publish on GitHub Pages
1. Create a public GitHub repository (for example mds-visuals).
2. Upload index.html, style.css, script.js and the images folder directly to the repository root (not inside another folder).
3. Commit changes to main.
4. Go to Settings > Pages. Under Build and deployment choose Deploy from a branch, main, / (root), then Save.
5. Open the published URL shown in Pages settings.

Preview locally by opening index.html in a browser. No dependencies or build step required.

## Publish without GitHub (Netlify)
1. Extract the ZIP.
2. Open https://app.netlify.com/drop and sign in if requested.
3. Drag the extracted folder containing index.html into the upload area.
4. Use the assigned site URL or customize the site name in Netlify. To update, deploy the revised folder to the same project.

## Brand assets
The supplied logo is included as images/logo-original.png, a cropped web-optimized images/logo.webp, and a favicon. The header, footer, homepage, page metadata and email subject use MDS Visuals. The homepage logo is hidden when a hero photograph is added.
