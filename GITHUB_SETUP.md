# GitHub Setup Instructions

## Your Project is Ready for GitHub! 🚀

Your Amani Village of Hope website is now production-ready with:
- ✅ Vibrant, modern color palette
- ✅ Smooth floating card animations
- ✅ Glass morphism effects
- ✅ Responsive design
- ✅ Full donation system integration
- ✅ Git initialized and first commit created

## Follow These Steps to Push to GitHub

### Step 1: Create a New Repository on GitHub
1. Go to [github.com/new](https://github.com/new)
2. Sign in with username: **nick12530**
3. Repository name: **amani-village-of-hope** (or your preferred name)
4. Description: "Amani Village of Hope - A production-ready children's home website with vibrant design and donation integration"
5. Choose "Public" (so others can see and contribute)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

### Step 2: Connect Local Repository to GitHub
After creating the repository, you'll see a screen with commands. Run these in your terminal (replace `nick12530` with your actual username):

```bash
cd c:\Users\Admin\amani-village-of-hope
git branch -M main
git remote add origin https://github.com/nick12530/amani-village-of-hope.git
git push -u origin main
```

### Step 3: Authenticate with GitHub
When you run `git push`, you'll be prompted to authenticate:

**Option A: Personal Access Token (Recommended)**
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Set expiration and select scopes: `repo` (full control of private repositories)
4. Copy the token
5. Paste it when prompted for password in terminal

**Option B: GitHub CLI**
```bash
gh auth login
```

**Option C: SSH Key**
- Set up SSH key authentication for seamless pushes (more advanced)

## After Pushing to GitHub

### Deploy the Live Site (Optional but Recommended)

#### Using GitHub Pages + Vercel (Free, Recommended)
1. Push to GitHub (steps above)
2. Go to [vercel.com](https://vercel.com)
3. Sign up with GitHub
4. Click "New Project"
5. Select your `amani-village-of-hope` repository
6. Vercel will auto-detect Vite configuration
7. Click "Deploy"
8. Your site will be live at: `https://amani-village-of-hope-nick12530.vercel.app`

#### Using GitHub Pages
1. Go to your repository Settings → Pages
2. Under "Build and deployment", select:
   - Source: GitHub Actions
   - Choose Vite template
3. GitHub will automatically build and deploy on each push
4. Site will be available at: `https://nick12530.github.io/amani-village-of-hope`

## Project Features

### Enhanced Styling
- **Vibrant Color Palette**: Blue (#3b82f6), Orange (#f97316), Purple (#8b5cf6), Pink (#ec4899)
- **Floating Animations**: Cards gently float with staggered delays
- **Glass Effects**: Backdrop blur filters on all buttons
- **Gradient Text**: Titles with vibrant blue-to-purple gradients
- **Enhanced Shadows**: Vibrant color-based shadows for depth

### Components
- **Hero Section**: Full-width image with overlay text and gradient buttons
- **Gallery**: 8-image masonry layout with floating animations and captions
- **Donation Modal**: 5 methods (Mobile Money, Bank, In-Kind, PayPal, Contact)
- **Programs Section**: 3 programs with floating photo circles
- **Stories**: Success stories with gradient titles
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop

### Production Ready
- ✅ Optimized CSS with no unused styles
- ✅ Responsive breakpoints (375px, 768px, 1024px, 1440px+)
- ✅ Smooth page transitions
- ✅ Accessibility-friendly colors and contrast
- ✅ Fast loading with Vite build optimization

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Next Steps for Maintenance

1. **Content Updates**: Modify component text in `src/pages/` and `src/components/`
2. **Images**: Add new images to `src/assets/Images/` and update references
3. **Colors**: Edit CSS variables in `src/index.css` `:root` section
4. **Donations**: Update payment details in `src/components/DonationModal.jsx`

## Need Help?

- GitHub Docs: https://docs.github.com
- Vite Docs: https://vitejs.dev
- React Docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com

---

**Your repository is ready to go! Happy coding! 🎉**
