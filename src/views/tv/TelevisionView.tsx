import { ImageGrid, LinkGroup, Loading, Pagination } from "@ics4u-assignment-04/components";
import { TV_CATEGORIES, TV_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { ListsResponse } from "@ics4u-assignment-04/types";
import { toImageCells } from "@ics4u-assignment-04/utils";
import { Flex, Section } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const TelevisionView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [page, setPage] = useState(1);
  const { data } = useTmdb<ListsResponse>(`${TV_ENDPOINT}/${category}`, { page });

  if (!data) {
    return <Loading />;
  }

  const options = TV_CATEGORIES.map(({ label, value }) => ({ label, match: `/tv/category/${value}`, to: `/tv/category/${value}` }));

  return (
    <Section size="1">
      <Flex direction="column" gap="5">
        <LinkGroup options={options} />
        <ImageGrid images={toImageCells(data.results, "tv")} onClick={(image) => navigate(`/tv/${image.id}/summary`)} />
        <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      </Flex>
    </Section>
  );
};
