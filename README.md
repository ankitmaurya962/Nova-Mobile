# Nova Mobile — Phone Store Demo

A responsive phone-shopping storefront made with plain HTML, CSS and JavaScript. It has no framework, build step, backend, or dependencies.

## Run locally
1. Extract this ZIP.
2. Open this folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Features to explore
- Responsive navigation for mobile screens
- Product catalogue generated from a JavaScript array
- Brand/category filtering
- Search by phone name, brand, or storage detail
- Sort by price (low to high / high to low)
- Add-to-cart drawer with quantity controls and subtotal
- Newsletter form demo feedback
- Toast messages

## Deploy to Vercel with GitHub
1. Create a new GitHub repository, e.g. `nova-mobile-store`.
2. Upload the files in this folder to the repository root.
3. Sign in at https://vercel.com using GitHub.
4. Choose **Add New → Project**, then import your repository.
5. If prompted, choose **Other** as the framework preset.
6. Leave Build Command and Output Directory empty/default. This is a static site with no build step.
7. Click **Deploy** and open the `.vercel.app` URL when it is ready.

## Publish an update
Edit a file, then run:

```bash
git add .
git commit -m "Update phone store"
git push
```

Vercel automatically deploys new commits pushed to the connected production branch.

## Important limitations
This is a frontend learning demo only. Product data and cart state live in browser JavaScript memory. There is no real inventory, account system, order processing, email subscription storage, backend, or payment gateway. Do not collect real customer details or represent this demo as a functioning shop.
