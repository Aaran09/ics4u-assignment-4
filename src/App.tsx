import { MainLayout } from "@ics4u-assignment-04/layouts";
import {
  CareerView,
  CreditsView,
  EpisodeView,
  ErrorView,
  GenreView,
  HomeView,
  ImagesView,
  MoviesView,
  MovieView,
  PersonView,
  ReviewsView,
  SearchView,
  SeasonsView,
  SummaryView,
  TelevisionView,
  TrailersView,
  TrendingView,
} from "@ics4u-assignment-04/views";
import { Route, Routes } from "react-router-dom";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<MoviesView />} path="movie/category/:category" />
        <Route element={<TelevisionView />} path="tv/category/:category" />
        <Route element={<TrendingView />} path="trending/:media" />
        <Route element={<GenreView />} path="genre/:media/:genre" />
        <Route element={<SearchView />} path="search" />
        <Route element={<PersonView />} path="person/:id">
          <Route element={<CareerView />} path="career" />
          <Route element={<ImagesView />} path="images" />
        </Route>
        <Route element={<MovieView />} path=":media/:id">
          <Route element={<SummaryView />} path="summary" />
          <Route element={<SeasonsView />} path="seasons" />
          <Route element={<EpisodeView />} path="season/:seasonNumber" />
          <Route element={<CreditsView />} path="credits" />
          <Route element={<TrailersView />} path="trailers" />
          <Route element={<ReviewsView />} path="reviews" />
        </Route>
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
