import { ImageGrid, Loading } from "@ics4u-assignment-04/components";
import { TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { SeasonResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Button, Flex, Heading, Section } from "@radix-ui/themes";
import { LuArrowLeft } from "react-icons/lu";
import { useNavigate, useParams } from "react-router-dom";

export const EpisodeView = () => {
  const navigate = useNavigate();
  const { id, seasonNumber } = useParams();
  const { data } = useTmdb<SeasonResponse>(`${TV_ENDPOINT}/${id}/season/${seasonNumber}`, {});

  if (!data) {
    return <Loading />;
  }

  const gridData = data.episodes.map((episode) => ({
    id: episode.id,
    imageUrl: getImageUrl(episode.still_path),
    primaryText: `Ep ${episode.episode_number}: ${episode.name}`,
    secondaryText: episode.air_date,
  }));

  return (
    <Section size="1">
      <Flex direction="column" gap="3">
        <Flex align="center" justify="between">
          <Heading size="6">{data.name} Episodes</Heading>
          <Button onClick={() => navigate(-1)}>
            <Flex align="center" gap="2">
              <LuArrowLeft />
              Back
            </Flex>
          </Button>
        </Flex>
        <ImageGrid columns="3" images={gridData} />
      </Flex>
    </Section>
  );
};
