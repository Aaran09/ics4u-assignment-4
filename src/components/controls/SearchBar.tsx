import { TextField } from "@radix-ui/themes";
import type { ChangeEvent, ComponentProps } from "react";
import { LuSearch } from "react-icons/lu";
import { ICON_SIZE } from "../../constants";

type SearchBarProps = {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  radius?: ComponentProps<typeof TextField.Root>["radius"];
};

export const SearchBar = ({ value, onChange, placeholder = "Search movies...", radius }: SearchBarProps) => {
  return (
    <TextField.Root onChange={onChange} placeholder={placeholder} radius={radius} value={value}>
      <TextField.Slot>
        <LuSearch size={ICON_SIZE} />
      </TextField.Slot>
    </TextField.Root>
  );
};
