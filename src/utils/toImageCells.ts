import type { ImageCell, ListsResponse, Media } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils/getImageUrl";

export const toImageCells = (results: ListsResponse["results"], media: Media): ImageCell[] =>
  results.map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    media,
    primaryText: media === "movie" ? result.original_title : result.original_name,
  }));
