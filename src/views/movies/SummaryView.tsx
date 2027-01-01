import { DetailItem, Loading } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT, TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { MediaResponse } from "@ics4u-assignment-04/types";
import { Flex, Grid, Section, Text } from "@radix-ui/themes";
import { useParams } from "react-router-dom";

export const SummaryView = () => {
  const { media, id } = useParams();
  const { data } = useTmdb<MediaResponse>(`${media === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT}/${id}`, {});

  if (!data) {
    return <Loading />;
  }

  const details =
    media === "movie"
      ? [
          { label: "Release", value: data.release_date },
          { label: "Runtime", value: `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m` },
        ]
      : [
          { label: "Release", value: data.first_air_date },
          { label: "Status", value: data.status },
          { label: "Seasons", value: data.number_of_seasons },
          { label: "Episodes", value: data.number_of_episodes },
        ];

  if (media === "movie") {
    details.push(
      { label: "Genres", value: data.genres.map((genre) => genre.name).join(", ") },
      { label: "Rating", value: `${Math.round(data.vote_average * 10)}%` },
    );
  }

  return (
    <Section size="1">
      <Flex direction="column" gap="3">
        <Text color="gray" size="3" style={{ lineHeight: "1.6" }}>
          {data.overview}
        </Text>
        <Grid columns="2" gap="4" pt="2">
          {details.map((detail) => (
            <DetailItem key={detail.label} label={detail.label} value={detail.value} />
          ))}
        </Grid>
      </Flex>
    </Section>
  );
};
