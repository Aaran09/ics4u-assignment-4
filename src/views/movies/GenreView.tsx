import { ImageGrid, LinkGroup, Loading, Pagination } from "@ics4u-assignment-04/components";
import { DISCOVER_MOVIE, DISCOVER_TV, GENRES } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
import { toImageCells } from "@ics4u-assignment-04/utils";
import { Flex, Section } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const GenreView = () => {
  const navigate = useNavigate();
  const params = useParams();
  const media = params.media === "tv" ? "tv" : "movie";
  const genreId = GENRES[media].find((genre) => genre.value === params.genre)?.id;
  const [page, setPage] = useState(1);
  const { data } = useTmdb<ListsResponse>(media === "tv" ? DISCOVER_TV : DISCOVER_MOVIE, { page, with_genres: genreId });

  if (!data) {
    return <Loading />;
  }

  const genreOptions = GENRES[media].map(({ label, value }) => ({
    label,
    match: `/genre/${media}/${value}`,
    to: `/genre/${media}/${value}`,
  }));

  return (
    <Section size="1">
      <Flex direction="column" gap="5">
        <LinkGroup
          options={[
            { label: "Movie", match: "/genre/movie", to: "/genre/movie/action" },
            { label: "TV", match: "/genre/tv", to: "/genre/tv/action" },
          ]}
        />
        <LinkGroup options={genreOptions} />
        <ImageGrid images={toImageCells(data.results, media)} onClick={(image) => navigate(`/${media}/${image.id}/summary`)} />
        <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      </Flex>
    </Section>
  );
};
