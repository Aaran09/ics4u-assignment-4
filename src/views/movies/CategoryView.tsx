import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ImageGrid, LinkGroup, Loading, Pagination } from "../../components";
import { MOVIE_ENDPOINT } from "../../constants";
import { useTmdb } from "../../hooks";
import type { ImageCell, MovieResponse } from "../../types";
import { getImageUrl } from "../../utils";

const CATEGORIES = [
  { label: "Now Playing", to: "/movie/category/now_playing" },
  { label: "Popular", to: "/movie/category/popular" },
  { label: "Top Rated", to: "/movie/category/top_rated" },
  { label: "Upcoming", to: "/movie/category/upcoming" },
];

export const CategoryView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const { data } = useTmdb<MovieResponse>(`${MOVIE_ENDPOINT}/${category}`, { page });

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: String(newPage) });
  };

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));

  if (!data) {
    return <Loading />;
  }

  return (
    <>
      <LinkGroup items={CATEGORIES} />
      <ImageGrid images={gridData} onClick={(image) => navigate(`/movie/${image.id}/reviews`)} />
      <Pagination maxPages={data.total_pages} onClick={handlePageChange} page={page} />
    </>
  );
};
