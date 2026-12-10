import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ReaderProvider } from '@/src/context/ReaderContext';
import { ErrorBoundary } from '@/src/components/shared/ErrorBoundary';
import { MagazineHeader } from '@/src/components/layout/MagazineHeader';
import { MagazineFooter } from '@/src/components/layout/MagazineFooter';
import { HomePage } from '@/src/pages/HomePage';
import { RecipesPage } from '@/src/pages/RecipesPage';
import { RecipeDetailPage } from '@/src/pages/RecipeDetailPage';
import { CategoriesIndexPage } from '@/src/pages/CategoriesIndexPage';
import { CuisinesPage } from '@/src/pages/CuisinesPage';
import { CuisineDetailPage } from '@/src/pages/CuisineDetailPage';
import { TechniquesPage } from '@/src/pages/TechniquesPage';
import { IngredientsPage } from '@/src/pages/IngredientsPage';
import { EquipmentPage } from '@/src/pages/EquipmentPage';
import { StoriesPage } from '@/src/pages/StoriesPage';
import { ArticleDetailPage } from '@/src/pages/ArticleDetailPage';
import { ChefsPage } from '@/src/pages/ChefsPage';
import { ChefDetailPage } from '@/src/pages/ChefDetailPage';
import { PhotographyPage } from '@/src/pages/PhotographyPage';
import { AboutPage } from '@/src/pages/AboutPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { NewsletterPage } from '@/src/pages/NewsletterPage';
import { SavedRecipesPage } from '@/src/pages/SavedRecipesPage';
import { ShoppingListPage } from '@/src/pages/ShoppingListPage';
import { AccountPage } from '@/src/pages/AccountPage';
import { EditorialStudioPage } from '@/src/pages/EditorialStudioPage';
import { PrivacyPage, TermsPage } from '@/src/pages/LegalPages';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PublicationShell() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1f1e1c]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#156237] focus:px-4 focus:py-2 focus:text-xs focus:text-white"
      >
        Skip to main content
      </a>
      <MagazineHeader />
      <main id="main-content" className="flex-1">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/recipes/:slug" element={<RecipeDetailPage />} />
            <Route path="/search" element={<RecipesPage isSearchPage />} />
            <Route path="/categories" element={<CategoriesIndexPage />} />
            <Route path="/categories/:category" element={<RecipesPage />} />

            {/* Dedicated category routes */}
            <Route path="/breakfast" element={<RecipesPage forcedCategory="breakfast" />} />
            <Route path="/lunch" element={<RecipesPage forcedCategory="lunch" />} />
            <Route path="/dinner" element={<RecipesPage forcedCategory="dinner" />} />
            <Route path="/desserts" element={<RecipesPage forcedCategory="desserts" />} />
            <Route path="/baking" element={<RecipesPage forcedCategory="baking" />} />
            <Route path="/drinks" element={<RecipesPage forcedCategory="drinks" />} />
            <Route path="/vegetarian" element={<RecipesPage forcedCategory="vegetarian" />} />
            <Route path="/vegan" element={<RecipesPage forcedCategory="vegan" />} />
            <Route path="/quick-meals" element={<RecipesPage forcedCategory="quick-meals" />} />

            {/* Global Cuisines */}
            <Route path="/cuisines" element={<CuisinesPage />} />
            <Route path="/cuisines/:slug" element={<CuisineDetailPage />} />

            {/* Cooking Guides */}
            <Route path="/techniques" element={<TechniquesPage />} />
            <Route path="/ingredients" element={<IngredientsPage />} />
            <Route path="/equipment" element={<EquipmentPage />} />

            {/* Editorial Stories & Photography */}
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/stories/:slug" element={<ArticleDetailPage />} />
            <Route path="/articles" element={<StoriesPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />
            <Route path="/photography" element={<PhotographyPage />} />

            {/* Chef & Contributor Profiles */}
            <Route path="/chefs" element={<ChefsPage />} />
            <Route path="/chefs/:slug" element={<ChefDetailPage />} />

            {/* Reader Tools & Account */}
            <Route path="/saved" element={<SavedRecipesPage />} />
            <Route path="/shopping-list" element={<ShoppingListPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/editorial-studio" element={<EditorialStudioPage />} />

            {/* Publication & Legal */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/newsletter" element={<NewsletterPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* Custom 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <MagazineFooter />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ReaderProvider>
        <PublicationShell />
      </ReaderProvider>
    </BrowserRouter>
  );
}
