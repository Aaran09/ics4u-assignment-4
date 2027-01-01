import { LinkGroup, Loading, Modal } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT, TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { MediaResponse } from "@ics4u-assignment-04/types";
import { getBackdropUrl, getImageUrl } from "@ics4u-assignment-04/utils";
import { Box, Flex, Grid, Heading, Inset, ScrollArea } from "@radix-ui/themes";
import { Outlet, useNavigate, useParams } from "react-router-dom";

export const MovieView = () => {
  const navigate = useNavigate();
  const { media, id } = useParams();
  const { data } = useTmdb<MediaResponse>(`${media === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT}/${id}`, {});

  if (!data) {
    return <Loading />;
  }

  const title = data.title || data.name;
  const tabs = [
    { label: "Summary", path: "summary" },
    ...(media === "tv" ? [{ label: "Seasons", path: "seasons" }] : []),
    { label: "Credits", path: "credits" },
    { label: "Trailers", path: "trailers" },
    { label: "Reviews", path: "reviews" },
  ];

  return (
    <Modal isOpen onClose={() => navigate(-1)}>
      <Flex direction="column" height="100%">
        <Inset clip="padding-box" pb="current" side="top">
          <img alt={title} src={getBackdropUrl(data.backdrop_path)} style={{ height: "200px", objectFit: "cover", width: "100%" }} />
        </Inset>
        <Grid columns="auto 1fr" gap="5">
          <Box flexShrink="0">
            <img
              alt={title}
              src={getImageUrl(data.poster_path)}
              style={{ borderRadius: "var(--radius-3)", objectFit: "cover", width: "200px" }}
            />
          </Box>
          <Flex direction="column" gap="3">
            <Heading size="7">{title}</Heading>
            <Heading size="3" style={{ color: "var(--accent-9)" }}>
              {data.tagline}
            </Heading>
            <LinkGroup
              options={tabs.map(({ label, path }) => ({ label, match: `/${media}/${id}/${path}`, to: `/${media}/${id}/${path}` }))}
            />
            <ScrollArea scrollbars="vertical" style={{ height: "400px" }}>
              <Outlet />
            </ScrollArea>
          </Flex>
        </Grid>
      </Flex>
    </Modal>
  );
};
