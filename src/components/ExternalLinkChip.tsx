import { Chip, type ChipRootProps } from "@heroui/react";

export default function ExternalLinkChip({ link, children, size, color, variant }: { link: string, children: string, size?: ChipRootProps["size"], color?: ChipRootProps["color"], variant?: ChipRootProps["variant"] }) {
  return (
    <a 
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block no-underline cursor-pointer"
    >
      <Chip 
        size={size}
        color={color}
        variant={variant}
        className="cursor-pointer hover:opacity-80 transition-opacity"
      >
        {children}
      </Chip>
    </a>
  );
}