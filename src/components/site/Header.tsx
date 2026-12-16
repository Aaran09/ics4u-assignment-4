import { Flex, Heading } from "@radix-ui/themes";
import { useState } from "react";
import { LinkGroup } from "../controls/LinkGroup";
import { SearchBar } from "../controls/SearchBar";
import { ToggleGroup } from "../controls/ToggleGroup";

const NAV_ITEMS = [
  { label: "Movie", match: "/movie", to: "/movie/category/now_playing" },
  { label: "TV", match: "/tv", to: "/tv/category/airing_today" },
  { label: "Trending", match: "/trending", to: "/trending?interval=day&page=1" },
  { label: "Genre", match: "/genre", to: "/genre/movie/action" },
];

const MEDIA_OPTIONS = [
  { label: "Movie", value: "movie" },
  { label: "TV", value: "tv" },
  { label: "Person", value: "person" },
];

export const Header = () => {
  const [query, setQuery] = useState("");
  const [media, setMedia] = useState("movie");

  return (
    <Flex direction="column" gap="3" p="5" style={{ borderBottom: "1px solid var(--gray-6)" }} width="100%">
      <Flex justify="between">
        <Flex align="center" gap="6">
          <Heading size="6">TMDB Explorer</Heading>
          <LinkGroup items={NAV_ITEMS} />
        </Flex>
        <Flex gap="2">
          <SearchBar onChange={(event) => setQuery(event.target.value)} placeholder="Search..." radius="full" value={query} />
          <ToggleGroup onChange={setMedia} options={MEDIA_OPTIONS} value={media} />
        </Flex>
      </Flex>
    </Flex>
  );
};
