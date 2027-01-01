import { Footer, ImageGrid } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Avatar, Button, Container, Flex, Heading } from "@radix-ui/themes";
import { LuFilm, LuMonitor, LuUsersRound } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

export const HomeView = () => {
  const navigate = useNavigate();
  const { data } = useTmdb<ListsResponse>(`${MOVIE_ENDPOINT}/now_playing`, {});

  const gridData = (data?.results ?? []).slice(0, 4).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
  }));

  return (
    <Container size="4">
      <Flex align="center" direction="column" height="100vh">
        <Flex asChild direction="column" flexGrow="1" justify="center">
          <main>
            <Flex align="center" direction="column" gap="5" p="4">
              <Flex gap="5">
                <Avatar fallback={<LuFilm size={60} />} radius="full" size="8" />
                <Avatar fallback={<LuMonitor size={60} />} radius="full" size="8" />
                <Avatar fallback={<LuUsersRound size={60} />} radius="full" size="8" />
              </Flex>
              <Heading align="center" size="9">
                TMDB Explorer
              </Heading>
              <Button onClick={() => navigate("/movie/category/now_playing")} size="3">
                Enter
              </Button>
              <ImageGrid columns="4" images={gridData} />
            </Flex>
          </main>
        </Flex>
        <Footer />
      </Flex>
    </Container>
  );
};
