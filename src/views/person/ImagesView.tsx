import { ImageGrid, Loading } from "@ics4u-assignment-04/components";
import { PERSON_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ImagesResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Section, Text } from "@radix-ui/themes";
import { useParams } from "react-router-dom";

export const ImagesView = () => {
  const { id } = useParams();
  const { data } = useTmdb<ImagesResponse>(`${PERSON_ENDPOINT}/${id}/images`, {});

  if (!data) {
    return <Loading />;
  }

  const gridData = data.profiles.map((profile, index) => ({
    id: index,
    imageUrl: getImageUrl(profile.file_path),
  }));

  return (
    <Section size="1">
      <ImageGrid images={gridData} />
      {data.profiles.length === 0 && <Text>No images available</Text>}
    </Section>
  );
};
