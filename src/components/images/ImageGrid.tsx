import { Box, Flex, Grid, Heading, Text } from "@radix-ui/themes";
import type { ImageCell } from "../../types";

type ImageGridProps = {
  images: ImageCell[];
  onClick: (image: ImageCell) => void;
};

export const ImageGrid = ({ images, onClick }: ImageGridProps) => {
  return (
    <Grid columns="5" gap="5">
      {images.map((image) => (
        <Box
          key={image.id}
          style={{
            backgroundColor: "var(--gray-3)",
            borderRadius: "var(--radius-3)",
            overflow: "hidden",
          }}
        >
          <Flex direction="column" onClick={() => onClick(image)} style={{ cursor: "pointer" }}>
            <img
              alt={image.primaryText}
              src={image.imageUrl}
              style={{ display: "block", height: "300px", objectFit: "cover", width: "100%" }}
            />
            {(image.primaryText || image.secondaryText) && (
              <Flex direction="column" p="3">
                {image.primaryText && (
                  <Heading align="center" size="3" wrap="balance">
                    {image.primaryText}
                  </Heading>
                )}
                {image.secondaryText && (
                  <Text align="center" size="3" style={{ color: "var(--accent-9)" }} weight="bold">
                    {image.secondaryText}
                  </Text>
                )}
              </Flex>
            )}
          </Flex>
        </Box>
      ))}
    </Grid>
  );
};
