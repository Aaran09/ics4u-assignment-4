import { Loading } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT, TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ReviewsResponse } from "@ics4u-assignment-04/types";
import { Card, Flex, Heading, Section, Text } from "@radix-ui/themes";
import { useParams } from "react-router-dom";

export const ReviewsView = () => {
  const { media, id } = useParams();
  const { data } = useTmdb<ReviewsResponse>(`${media === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT}/${id}/reviews`, {});

  if (!data) {
    return <Loading />;
  }

  return (
    <Section size="1">
      <Flex direction="column" gap="3">
        {data.results.slice(0, 5).map((review) => (
          <Card key={review.id} size="1" variant="surface">
            <Flex direction="column" gap="2">
              <Heading color="gray" mb="2" size="3">
                By {review.author}
              </Heading>
              <Text color="gray" size="2" style={{ lineHeight: "1.6" }}>
                {review.content}
              </Text>
            </Flex>
          </Card>
        ))}
        {data.results.length === 0 && <Text color="gray">No reviews available</Text>}
      </Flex>
    </Section>
  );
};
