import { ImageGrid, Loading } from "@ics4u-assignment-04/components";
import { TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImageCell, SeasonsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Flex, Section } from "@radix-ui/themes";
import { useNavigate, useParams } from "react-router-dom";

export const SeasonsView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useTmdb<SeasonsResponse>(`${TV_ENDPOINT}/${id}`, {});

  if (!data) {
    return <Loading />;
  }

  const gridData: ImageCell[] = data.seasons
    .filter((season) => season.season_number > 0)
    .map((season) => ({
      id: season.id,
      imageUrl: getImageUrl(season.poster_path),
      primaryText: `${data.name} - ${season.name}`,
      season: season.season_number,
    }));

  return (
    <Section size="1">
      <Flex direction="column" gap="3">
        <ImageGrid columns="3" images={gridData} onClick={(image) => navigate(`/tv/${id}/season/${image.season}`)} />
      </Flex>
    </Section>
  );
};
