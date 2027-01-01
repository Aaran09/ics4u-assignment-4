import { DetailItem, LinkGroup, Loading } from "@ics4u-assignment-04/components";
import { PERSON_ENDPOINT } from "@ics4u-assignment-04/constants";
import { useTmdb } from "@ics4u-assignment-04/hooks";
import type { PersonResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Button, Flex, Grid, Heading, Inset, Section, Text } from "@radix-ui/themes";
import { LuArrowLeft } from "react-icons/lu";
import { Outlet, useNavigate, useParams } from "react-router-dom";

export const PersonView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useTmdb<PersonResponse>(`${PERSON_ENDPOINT}/${id}`, {});

  if (!data) {
    return <Loading />;
  }

  return (
    <Section size="1">
      <Flex gap="5">
        <Flex align="center" direction="column" flexShrink="0" gap="3">
          <Inset clip="padding-box" pb="current" side="top">
            <img
              alt={data.name}
              src={getImageUrl(data.profile_path)}
              style={{ borderRadius: "var(--radius-3)", objectFit: "cover", width: "200px" }}
            />
          </Inset>
          <Button onClick={() => navigate(-1)}>
            <Flex align="center" gap="2">
              <LuArrowLeft />
              Back
            </Flex>
          </Button>
        </Flex>
        <Flex direction="column" gap="4">
          <Heading size="8">{data.name}</Heading>
          <Grid columns="4" gap="3">
            <DetailItem label="Place of Birth" value={data.place_of_birth || "N/A"} />
            <DetailItem label="Born" value={data.birthday || "N/A"} />
            <DetailItem label="Died" value={data.deathday || "N/A"} />
            <DetailItem label="Known For" value={data.known_for_department || "N/A"} />
          </Grid>
          <Text size="3">{data.biography || "No biography available"}</Text>
          <LinkGroup
            options={[
              { label: "Career", match: `/person/${id}/career`, to: `/person/${id}/career` },
              { label: "Images", match: `/person/${id}/images`, to: `/person/${id}/images` },
            ]}
          />
        </Flex>
      </Flex>
      <Outlet />
    </Section>
  );
};
