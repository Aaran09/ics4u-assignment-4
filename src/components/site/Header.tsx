import { LinkGroup, SearchBar, ToggleGroup } from "@ics4u-assignment-04/components";
import { NAV_LINKS, SEARCH_OPTIONS } from "@ics4u-assignment-04/constants";
import { Flex, Heading } from "@radix-ui/themes";
import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export const Header = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [media, setMedia] = useState(searchParams.get("media") || "movie");

  const search = (newQuery: string, newMedia: string) => {
    setQuery(newQuery);
    setMedia(newMedia);
    navigate(`/search?q=${encodeURIComponent(newQuery)}&media=${newMedia}`, { replace: pathname === "/search" });
  };

  return (
    <Flex direction="column" gap="3" p="5" style={{ borderBottom: "1px solid var(--gray-6)" }} width="100%">
      <Flex justify="between">
        <Flex align="center" gap="6">
          <Heading size="6">TMDB Explorer</Heading>
          <LinkGroup options={NAV_LINKS} />
        </Flex>
        <Flex gap="2">
          <SearchBar onChange={(value) => search(value, media)} value={query} />
          <ToggleGroup onClick={(value) => search(query, value)} options={SEARCH_OPTIONS} value={media} />
        </Flex>
      </Flex>
    </Flex>
  );
};
