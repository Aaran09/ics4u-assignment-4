import { ImageGrid, LinkGroup, Loading, Pagination } from "@ics4u-assignment-04/components";
import { MOVIE_CATEGORIES, MOVIE_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
import { toImageCells } from "@ics4u-assignment-04/utils";
import { Flex, Section } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const MoviesView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [page, setPage] = useState(1);
  const { data } = useTmdb<ListsResponse>(`${MOVIE_ENDPOINT}/${category}`, { page });

  if (!data) {
    return <Loading />;
  }

  const options = MOVIE_CATEGORIES.map(({ label, value }) => ({
    label,
    match: `/movie/category/${value}`,
    to: `/movie/category/${value}`,
  }));

  return (
    <Section size="1">
      <Flex direction="column" gap="5">
        <LinkGroup options={options} />
        <ImageGrid images={toImageCells(data.results, "movie")} onClick={(image) => navigate(`/movie/${image.id}/summary`)} />
        <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      </Flex>
    </Section>
  );
};
