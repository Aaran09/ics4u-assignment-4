import { ImageGrid, Loading, Pagination } from "@ics4u-assignment-04/components";
import { RATE_LIMIT_DELAY, SEARCH_ENDPOINT, SEARCH_OPTIONS } from "@ics4u-assignment-04/constants";
import { useDebounce, useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImageCell, SearchResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Em, Flex, Heading, Section, Text } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export const SearchView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const media = searchParams.get("media") || "movie";
  const debouncedQuery = useDebounce(query, RATE_LIMIT_DELAY);
  const [page, setPage] = useState(1);
  const { data } = useTmdb<SearchResponse>(`${SEARCH_ENDPOINT}/${media}`, { page, query: debouncedQuery });

  if (!data) {
    return <Loading />;
  }

  const gridData: ImageCell[] = data.results.map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path || result.profile_path),
    primaryText: result.title || result.name,
  }));

  return (
    <Section size="1">
      <Flex direction="column" gap="5">
        <Flex align="center" gap="2">
          <Heading size="6">{SEARCH_OPTIONS.find((option) => option.value === media)?.label}:</Heading>
          <Heading size="6">
            {`${data.total_results} result(s) for `}
            <Em>{query}</Em>
          </Heading>
        </Flex>
        {data.results.length > 0 ? (
          <>
            <ImageGrid
              images={gridData}
              onClick={(image) => navigate(`/${media}/${image.id}/${media === "person" ? "career" : "summary"}`)}
            />
            <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
          </>
        ) : (
          <Text>No search results found</Text>
        )}
      </Flex>
    </Section>
  );
};
