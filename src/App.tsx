import { MainLayout } from "@ics4u-assignment-04/layouts";
import { CategoryView, ErrorView, HomeView, MovieView, ReviewsView, SearchView, TrendingView } from "@ics4u-assignment-04/views";
import { Route, Routes } from "react-router-dom";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<CategoryView />} path="movie/category/:category" />
        <Route element={<TrendingView />} path="trending" />
        <Route element={<SearchView />} path="search" />
        <Route element={<MovieView />} path="movie/:id">
          <Route element={<ReviewsView />} path="reviews" />
        </Route>
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
