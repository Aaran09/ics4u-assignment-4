import { ImageGrid, LinkGroup, Loading, ToggleGroup } from "@ics4u-assignment-04/components";
import { INTERVAL_OPTIONS, TRENDING_MOVIE, TRENDING_TV } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
import { toImageCells } from "@ics4u-assignment-04/utils";
import { Flex, Section } from "@radix-ui/themes";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

export const TrendingView = () => {
  const navigate = useNavigate();
  const media = useParams().media === "tv" ? "tv" : "movie";
  const [searchParams, setSearchParams] = useSearchParams();
  const interval = searchParams.get("interval") || "day";
  const { data } = useTmdb<ListsResponse>(`${media === "tv" ? TRENDING_TV : TRENDING_MOVIE}/${interval}`, {});

  if (!data) {
    return <Loading />;
  }

  return (
    <Section size="1">
      <Flex direction="column" gap="5">
        <Flex align="center" justify="between">
          <LinkGroup
            options={[
              { label: "Movie", match: "/trending/movie", to: `/trending/movie?interval=${interval}` },
              { label: "TV", match: "/trending/tv", to: `/trending/tv?interval=${interval}` },
            ]}
          />
          <ToggleGroup
            onClick={(value) => setSearchParams({ interval: value }, { replace: true })}
            options={INTERVAL_OPTIONS}
            value={interval}
          />
        </Flex>
        <ImageGrid images={toImageCells(data.results, media)} onClick={(image) => navigate(`/${media}/${image.id}/summary`)} />
      </Flex>
    </Section>
  );
};
