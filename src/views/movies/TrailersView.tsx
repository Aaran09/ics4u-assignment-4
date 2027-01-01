import { Loading } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT, TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { VideosResponse } from "@ics4u-assignment-04/types";
import { AspectRatio, Grid, Section, Text } from "@radix-ui/themes";
import { useParams } from "react-router-dom";

export const TrailersView = () => {
  const { media, id } = useParams();
  const { data } = useTmdb<VideosResponse>(`${media === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT}/${id}/videos`, {});

  if (!data) {
    return <Loading />;
  }

  const trailers = data.results.filter((video) => video.site === "YouTube" && video.type === "Trailer");

  return (
    <Section size="1">
      {trailers.length > 0 ? (
        <Grid columns="2" gap="3">
          {trailers.map((trailer) => (
            <AspectRatio key={trailer.id} ratio={16 / 9}>
              <iframe
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                src={`https://www.youtube.com/embed/${trailer.key}`}
                style={{ border: "none", borderRadius: "var(--radius-3)", height: "100%", width: "100%" }}
                title={trailer.name}
              />
            </AspectRatio>
          ))}
        </Grid>
      ) : (
        <Text color="gray">No trailers available</Text>
      )}
    </Section>
  );
};
