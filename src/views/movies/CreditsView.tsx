import { ImageGrid, Loading } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT, TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { CreditsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Section, Text } from "@radix-ui/themes";
import { useNavigate, useParams } from "react-router-dom";

export const CreditsView = () => {
  const navigate = useNavigate();
  const { media, id } = useParams();
  const { data } = useTmdb<CreditsResponse>(`${media === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT}/${id}/credits`, {});

  if (!data) {
    return <Loading />;
  }

  const gridData = data.cast.map((person) => ({
    id: person.id,
    imageUrl: getImageUrl(person.profile_path),
    primaryText: person.name,
    secondaryText: person.character,
  }));

  return (
    <Section size="1">
      <ImageGrid columns="3" images={gridData} onClick={(image) => navigate(`/person/${image.id}/career`)} />
      {data.cast.length === 0 && <Text color="gray">No credits available</Text>}
    </Section>
  );
};
