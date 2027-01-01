import { ImageGrid, Loading } from "@ics4u-assignment-04/components";
import { PERSON_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { CreditsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Section, Text } from "@radix-ui/themes";
import { useNavigate, useParams } from "react-router-dom";

export const CareerView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useTmdb<CreditsResponse>(`${PERSON_ENDPOINT}/${id}/movie_credits`, {});

  if (!data) {
    return <Loading />;
  }

  const gridData = data.cast.map((movie) => ({
    id: movie.id,
    imageUrl: getImageUrl(movie.poster_path),
    primaryText: movie.title,
    secondaryText: movie.character,
  }));

  return (
    <Section size="1">
      <ImageGrid images={gridData} onClick={(image) => navigate(`/movie/${image.id}/summary`)} />
      {data.cast.length === 0 && <Text color="gray">No career available</Text>}
    </Section>
  );
};
