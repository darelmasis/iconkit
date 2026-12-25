import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  IIconLight,
  IIconRegular,
  IIconThin,
  ICursorIconDefault,
  ICursorIconLight,
  ICursorIconRegular,
  ICursorIconThin,
  IceCreamIconDefault,
  IceCreamIconLight,
  IceCreamIconRegular,
  IceCreamIconThin,
  IceSkateIconDefault,
  IceSkateIconLight,
  IceSkateIconRegular,
  IceSkateIconThin,
  IciclesIconDefault,
  IciclesIconLight,
  IciclesIconRegular,
  IciclesIconThin,
  IconsAltIconDefault,
  IconsAltIconLight,
  IconsAltIconRegular,
  IconsAltIconThin,
  IdBadgeIconDefault,
  IdBadgeIconLight,
  IdBadgeIconRegular,
  IdBadgeIconThin,
  IdCardAltIconDefault,
  IdCardAltIconLight,
  IdCardAltIconRegular,
  IdCardAltIconThin,
  IglooIconDefault,
  IglooIconLight,
  IglooIconRegular,
  IglooIconThin,
  IlsIconDefault,
  IlsIconLight,
  IlsIconRegular,
  IlsIconThin,
  ImageIconDefault,
  ImageIconLight,
  ImageIconRegular,
  ImageIconThin,
  ImageBrokenIconDefault,
  ImageBrokenIconLight,
  ImageBrokenIconRegular,
  ImageBrokenIconThin,
  ImageCircleArrowDownIconDefault,
  ImageCircleArrowDownIconLight,
  ImageCircleArrowDownIconRegular,
  ImageCircleArrowDownIconThin,
  ImageCircleCheckIconDefault,
  ImageCircleCheckIconLight,
  ImageCircleCheckIconRegular,
  ImageCircleCheckIconThin,
  ImageCirclePlusIconDefault,
  ImageCirclePlusIconLight,
  ImageCirclePlusIconRegular,
  ImageCirclePlusIconThin,
  ImageCircleXmarkIconDefault,
  ImageCircleXmarkIconLight,
  ImageCircleXmarkIconRegular,
  ImageCircleXmarkIconThin,
  ImageLandscapeIconDefault,
  ImageLandscapeIconLight,
  ImageLandscapeIconRegular,
  ImageLandscapeIconThin,
  ImageMusicIconDefault,
  ImageMusicIconLight,
  ImageMusicIconRegular,
  ImageMusicIconThin,
  ImagePolaroidIconDefault,
  ImagePolaroidIconLight,
  ImagePolaroidIconRegular,
  ImagePolaroidIconThin,
  ImagePolaroidUserIconDefault,
  ImagePolaroidUserIconLight,
  ImagePolaroidUserIconRegular,
  ImagePolaroidUserIconThin,
  ImagePortraitIconDefault,
  ImagePortraitIconLight,
  ImagePortraitIconRegular,
  ImagePortraitIconThin,
  ImageSlashIconDefault,
  ImageSlashIconLight,
  ImageSlashIconRegular,
  ImageSlashIconThin,
  ImageStackIconDefault,
  ImageStackIconLight,
  ImageStackIconRegular,
  ImageStackIconThin,
  ImageUserIconDefault,
  ImageUserIconLight,
  ImageUserIconRegular,
  ImageUserIconThin,
  ImagesIconDefault,
  ImagesIconLight,
  ImagesIconRegular,
  ImagesIconThin,
  ImagesUserIconDefault,
  ImagesUserIconLight,
  ImagesUserIconRegular,
  ImagesUserIconThin,
  InboxIconDefault,
  InboxIconLight,
  InboxIconRegular,
  InboxIconThin,
  InboxArrowDownIconDefault,
  InboxArrowDownIconLight,
  InboxArrowDownIconRegular,
  InboxArrowDownIconThin,
  InboxArrowUpIconDefault,
  InboxArrowUpIconLight,
  InboxArrowUpIconRegular,
  InboxArrowUpIconThin,
  InboxFullIconDefault,
  InboxFullIconLight,
  InboxFullIconRegular,
  InboxFullIconThin,
  InboxesIconDefault,
  InboxesIconLight,
  InboxesIconRegular,
  InboxesIconThin,
  IndentIconDefault,
  IndentIconLight,
  IndentIconRegular,
  IndentIconThin,
  IndianRupeeIconDefault,
  IndianRupeeIconLight,
  IndianRupeeIconRegular,
  IndianRupeeIconThin,
  IndustryIconDefault,
  IndustryIconLight,
  IndustryIconRegular,
  IndustryIconThin,
  IndustryAltIconDefault,
  IndustryAltIconLight,
  IndustryAltIconRegular,
  IndustryAltIconThin,
  InfinityIconLight,
  InfinityIconRegular,
  InfinityIconThin,
  InfoIconDefault,
  InfoIconLight,
  InfoIconRegular,
  InfoIconThin,
  InfoSquareIconDefault,
  InfoSquareIconLight,
  InfoSquareIconRegular,
  InfoSquareIconThin,
  InhalerIconDefault,
  InhalerIconLight,
  InhalerIconRegular,
  InhalerIconThin,
  InputNumericIconDefault,
  InputNumericIconLight,
  InputNumericIconRegular,
  InputNumericIconThin,
  InputPasswordIconDefault,
  InputPasswordIconLight,
  InputPasswordIconRegular,
  InputPasswordIconThin,
  InputPipeIconDefault,
  InputPipeIconLight,
  InputPipeIconRegular,
  InputPipeIconThin,
  InputTextIconDefault,
  InputTextIconLight,
  InputTextIconRegular,
  InputTextIconThin,
  IntegralIconLight,
  IntegralIconRegular,
  IntegralIconThin,
  InterrobangIconDefault,
  InterrobangIconLight,
  InterrobangIconRegular,
  InterrobangIconThin,
  IntersectionIconLight,
  IntersectionIconRegular,
  IntersectionIconThin,
  InventoryIconDefault,
  InventoryIconLight,
  InventoryIconRegular,
  InventoryIconThin,
  IslandTreePalmIconDefault,
  IslandTreePalmIconLight,
  IslandTreePalmIconRegular,
  IslandTreePalmIconThin,
  ItalicIconLight,
  ItalicIconRegular,
  ItalicIconThin,
} from "../../../icons/static/duotone/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const IVariants = {
  "light": IIconLight,
  "regular": IIconRegular,
  "thin": IIconThin,
};

export const IIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IVariants[variant as keyof typeof IVariants]
      ?? IVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IIcon instead. */
export { IIcon as I };

const ICursorVariants = {
  "default": ICursorIconDefault,
  "light": ICursorIconLight,
  "regular": ICursorIconRegular,
  "thin": ICursorIconThin,
};

export const ICursorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ICursorVariants[variant as keyof typeof ICursorVariants]
      ?? ICursorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ICursorIcon instead. */
export { ICursorIcon as ICursor };

const IceCreamVariants = {
  "default": IceCreamIconDefault,
  "light": IceCreamIconLight,
  "regular": IceCreamIconRegular,
  "thin": IceCreamIconThin,
};

export const IceCreamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IceCreamVariants[variant as keyof typeof IceCreamVariants]
      ?? IceCreamVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IceCreamIcon instead. */
export { IceCreamIcon as IceCream };

const IceSkateVariants = {
  "default": IceSkateIconDefault,
  "light": IceSkateIconLight,
  "regular": IceSkateIconRegular,
  "thin": IceSkateIconThin,
};

export const IceSkateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IceSkateVariants[variant as keyof typeof IceSkateVariants]
      ?? IceSkateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IceSkateIcon instead. */
export { IceSkateIcon as IceSkate };

const IciclesVariants = {
  "default": IciclesIconDefault,
  "light": IciclesIconLight,
  "regular": IciclesIconRegular,
  "thin": IciclesIconThin,
};

export const IciclesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IciclesVariants[variant as keyof typeof IciclesVariants]
      ?? IciclesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IciclesIcon instead. */
export { IciclesIcon as Icicles };

const IconsAltVariants = {
  "default": IconsAltIconDefault,
  "light": IconsAltIconLight,
  "regular": IconsAltIconRegular,
  "thin": IconsAltIconThin,
};

export const IconsAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IconsAltVariants[variant as keyof typeof IconsAltVariants]
      ?? IconsAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IconsAltIcon instead. */
export { IconsAltIcon as IconsAlt };

const IdBadgeVariants = {
  "default": IdBadgeIconDefault,
  "light": IdBadgeIconLight,
  "regular": IdBadgeIconRegular,
  "thin": IdBadgeIconThin,
};

export const IdBadgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IdBadgeVariants[variant as keyof typeof IdBadgeVariants]
      ?? IdBadgeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IdBadgeIcon instead. */
export { IdBadgeIcon as IdBadge };

const IdCardAltVariants = {
  "default": IdCardAltIconDefault,
  "light": IdCardAltIconLight,
  "regular": IdCardAltIconRegular,
  "thin": IdCardAltIconThin,
};

export const IdCardAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IdCardAltVariants[variant as keyof typeof IdCardAltVariants]
      ?? IdCardAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IdCardAltIcon instead. */
export { IdCardAltIcon as IdCardAlt };

const IglooVariants = {
  "default": IglooIconDefault,
  "light": IglooIconLight,
  "regular": IglooIconRegular,
  "thin": IglooIconThin,
};

export const IglooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IglooVariants[variant as keyof typeof IglooVariants]
      ?? IglooVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IglooIcon instead. */
export { IglooIcon as Igloo };

const IlsVariants = {
  "default": IlsIconDefault,
  "light": IlsIconLight,
  "regular": IlsIconRegular,
  "thin": IlsIconThin,
};

export const IlsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IlsVariants[variant as keyof typeof IlsVariants]
      ?? IlsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IlsIcon instead. */
export { IlsIcon as Ils };

const ImageVariants = {
  "default": ImageIconDefault,
  "light": ImageIconLight,
  "regular": ImageIconRegular,
  "thin": ImageIconThin,
};

export const ImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageVariants[variant as keyof typeof ImageVariants]
      ?? ImageVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageIcon instead. */
export { ImageIcon as Image };

const ImageBrokenVariants = {
  "default": ImageBrokenIconDefault,
  "light": ImageBrokenIconLight,
  "regular": ImageBrokenIconRegular,
  "thin": ImageBrokenIconThin,
};

export const ImageBrokenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageBrokenVariants[variant as keyof typeof ImageBrokenVariants]
      ?? ImageBrokenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageBrokenIcon instead. */
export { ImageBrokenIcon as ImageBroken };

const ImageCircleArrowDownVariants = {
  "default": ImageCircleArrowDownIconDefault,
  "light": ImageCircleArrowDownIconLight,
  "regular": ImageCircleArrowDownIconRegular,
  "thin": ImageCircleArrowDownIconThin,
};

export const ImageCircleArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageCircleArrowDownVariants[variant as keyof typeof ImageCircleArrowDownVariants]
      ?? ImageCircleArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageCircleArrowDownIcon instead. */
export { ImageCircleArrowDownIcon as ImageCircleArrowDown };

const ImageCircleCheckVariants = {
  "default": ImageCircleCheckIconDefault,
  "light": ImageCircleCheckIconLight,
  "regular": ImageCircleCheckIconRegular,
  "thin": ImageCircleCheckIconThin,
};

export const ImageCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageCircleCheckVariants[variant as keyof typeof ImageCircleCheckVariants]
      ?? ImageCircleCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageCircleCheckIcon instead. */
export { ImageCircleCheckIcon as ImageCircleCheck };

const ImageCirclePlusVariants = {
  "default": ImageCirclePlusIconDefault,
  "light": ImageCirclePlusIconLight,
  "regular": ImageCirclePlusIconRegular,
  "thin": ImageCirclePlusIconThin,
};

export const ImageCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageCirclePlusVariants[variant as keyof typeof ImageCirclePlusVariants]
      ?? ImageCirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageCirclePlusIcon instead. */
export { ImageCirclePlusIcon as ImageCirclePlus };

const ImageCircleXmarkVariants = {
  "default": ImageCircleXmarkIconDefault,
  "light": ImageCircleXmarkIconLight,
  "regular": ImageCircleXmarkIconRegular,
  "thin": ImageCircleXmarkIconThin,
};

export const ImageCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageCircleXmarkVariants[variant as keyof typeof ImageCircleXmarkVariants]
      ?? ImageCircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageCircleXmarkIcon instead. */
export { ImageCircleXmarkIcon as ImageCircleXmark };

const ImageLandscapeVariants = {
  "default": ImageLandscapeIconDefault,
  "light": ImageLandscapeIconLight,
  "regular": ImageLandscapeIconRegular,
  "thin": ImageLandscapeIconThin,
};

export const ImageLandscapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageLandscapeVariants[variant as keyof typeof ImageLandscapeVariants]
      ?? ImageLandscapeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageLandscapeIcon instead. */
export { ImageLandscapeIcon as ImageLandscape };

const ImageMusicVariants = {
  "default": ImageMusicIconDefault,
  "light": ImageMusicIconLight,
  "regular": ImageMusicIconRegular,
  "thin": ImageMusicIconThin,
};

export const ImageMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageMusicVariants[variant as keyof typeof ImageMusicVariants]
      ?? ImageMusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageMusicIcon instead. */
export { ImageMusicIcon as ImageMusic };

const ImagePolaroidVariants = {
  "default": ImagePolaroidIconDefault,
  "light": ImagePolaroidIconLight,
  "regular": ImagePolaroidIconRegular,
  "thin": ImagePolaroidIconThin,
};

export const ImagePolaroidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagePolaroidVariants[variant as keyof typeof ImagePolaroidVariants]
      ?? ImagePolaroidVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagePolaroidIcon instead. */
export { ImagePolaroidIcon as ImagePolaroid };

const ImagePolaroidUserVariants = {
  "default": ImagePolaroidUserIconDefault,
  "light": ImagePolaroidUserIconLight,
  "regular": ImagePolaroidUserIconRegular,
  "thin": ImagePolaroidUserIconThin,
};

export const ImagePolaroidUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagePolaroidUserVariants[variant as keyof typeof ImagePolaroidUserVariants]
      ?? ImagePolaroidUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagePolaroidUserIcon instead. */
export { ImagePolaroidUserIcon as ImagePolaroidUser };

const ImagePortraitVariants = {
  "default": ImagePortraitIconDefault,
  "light": ImagePortraitIconLight,
  "regular": ImagePortraitIconRegular,
  "thin": ImagePortraitIconThin,
};

export const ImagePortraitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagePortraitVariants[variant as keyof typeof ImagePortraitVariants]
      ?? ImagePortraitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagePortraitIcon instead. */
export { ImagePortraitIcon as ImagePortrait };

const ImageSlashVariants = {
  "default": ImageSlashIconDefault,
  "light": ImageSlashIconLight,
  "regular": ImageSlashIconRegular,
  "thin": ImageSlashIconThin,
};

export const ImageSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageSlashVariants[variant as keyof typeof ImageSlashVariants]
      ?? ImageSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageSlashIcon instead. */
export { ImageSlashIcon as ImageSlash };

const ImageStackVariants = {
  "default": ImageStackIconDefault,
  "light": ImageStackIconLight,
  "regular": ImageStackIconRegular,
  "thin": ImageStackIconThin,
};

export const ImageStackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageStackVariants[variant as keyof typeof ImageStackVariants]
      ?? ImageStackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageStackIcon instead. */
export { ImageStackIcon as ImageStack };

const ImageUserVariants = {
  "default": ImageUserIconDefault,
  "light": ImageUserIconLight,
  "regular": ImageUserIconRegular,
  "thin": ImageUserIconThin,
};

export const ImageUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImageUserVariants[variant as keyof typeof ImageUserVariants]
      ?? ImageUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImageUserIcon instead. */
export { ImageUserIcon as ImageUser };

const ImagesVariants = {
  "default": ImagesIconDefault,
  "light": ImagesIconLight,
  "regular": ImagesIconRegular,
  "thin": ImagesIconThin,
};

export const ImagesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagesVariants[variant as keyof typeof ImagesVariants]
      ?? ImagesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagesIcon instead. */
export { ImagesIcon as Images };

const ImagesUserVariants = {
  "default": ImagesUserIconDefault,
  "light": ImagesUserIconLight,
  "regular": ImagesUserIconRegular,
  "thin": ImagesUserIconThin,
};

export const ImagesUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ImagesUserVariants[variant as keyof typeof ImagesUserVariants]
      ?? ImagesUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ImagesUserIcon instead. */
export { ImagesUserIcon as ImagesUser };

const InboxVariants = {
  "default": InboxIconDefault,
  "light": InboxIconLight,
  "regular": InboxIconRegular,
  "thin": InboxIconThin,
};

export const InboxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxVariants[variant as keyof typeof InboxVariants]
      ?? InboxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxIcon instead. */
export { InboxIcon as Inbox };

const InboxArrowDownVariants = {
  "default": InboxArrowDownIconDefault,
  "light": InboxArrowDownIconLight,
  "regular": InboxArrowDownIconRegular,
  "thin": InboxArrowDownIconThin,
};

export const InboxArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxArrowDownVariants[variant as keyof typeof InboxArrowDownVariants]
      ?? InboxArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxArrowDownIcon instead. */
export { InboxArrowDownIcon as InboxArrowDown };

const InboxArrowUpVariants = {
  "default": InboxArrowUpIconDefault,
  "light": InboxArrowUpIconLight,
  "regular": InboxArrowUpIconRegular,
  "thin": InboxArrowUpIconThin,
};

export const InboxArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxArrowUpVariants[variant as keyof typeof InboxArrowUpVariants]
      ?? InboxArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxArrowUpIcon instead. */
export { InboxArrowUpIcon as InboxArrowUp };

const InboxFullVariants = {
  "default": InboxFullIconDefault,
  "light": InboxFullIconLight,
  "regular": InboxFullIconRegular,
  "thin": InboxFullIconThin,
};

export const InboxFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxFullVariants[variant as keyof typeof InboxFullVariants]
      ?? InboxFullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxFullIcon instead. */
export { InboxFullIcon as InboxFull };

const InboxesVariants = {
  "default": InboxesIconDefault,
  "light": InboxesIconLight,
  "regular": InboxesIconRegular,
  "thin": InboxesIconThin,
};

export const InboxesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InboxesVariants[variant as keyof typeof InboxesVariants]
      ?? InboxesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InboxesIcon instead. */
export { InboxesIcon as Inboxes };

const IndentVariants = {
  "default": IndentIconDefault,
  "light": IndentIconLight,
  "regular": IndentIconRegular,
  "thin": IndentIconThin,
};

export const IndentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IndentVariants[variant as keyof typeof IndentVariants]
      ?? IndentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IndentIcon instead. */
export { IndentIcon as Indent };

const IndianRupeeVariants = {
  "default": IndianRupeeIconDefault,
  "light": IndianRupeeIconLight,
  "regular": IndianRupeeIconRegular,
  "thin": IndianRupeeIconThin,
};

export const IndianRupeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IndianRupeeVariants[variant as keyof typeof IndianRupeeVariants]
      ?? IndianRupeeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IndianRupeeIcon instead. */
export { IndianRupeeIcon as IndianRupee };

const IndustryVariants = {
  "default": IndustryIconDefault,
  "light": IndustryIconLight,
  "regular": IndustryIconRegular,
  "thin": IndustryIconThin,
};

export const IndustryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IndustryVariants[variant as keyof typeof IndustryVariants]
      ?? IndustryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IndustryIcon instead. */
export { IndustryIcon as Industry };

const IndustryAltVariants = {
  "default": IndustryAltIconDefault,
  "light": IndustryAltIconLight,
  "regular": IndustryAltIconRegular,
  "thin": IndustryAltIconThin,
};

export const IndustryAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IndustryAltVariants[variant as keyof typeof IndustryAltVariants]
      ?? IndustryAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IndustryAltIcon instead. */
export { IndustryAltIcon as IndustryAlt };

const InfinityVariants = {
  "light": InfinityIconLight,
  "regular": InfinityIconRegular,
  "thin": InfinityIconThin,
};

export const InfinityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InfinityVariants[variant as keyof typeof InfinityVariants]
      ?? InfinityVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InfinityIcon instead. */
export { InfinityIcon as Infinity };

const InfoVariants = {
  "default": InfoIconDefault,
  "light": InfoIconLight,
  "regular": InfoIconRegular,
  "thin": InfoIconThin,
};

export const InfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InfoVariants[variant as keyof typeof InfoVariants]
      ?? InfoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InfoIcon instead. */
export { InfoIcon as Info };

const InfoSquareVariants = {
  "default": InfoSquareIconDefault,
  "light": InfoSquareIconLight,
  "regular": InfoSquareIconRegular,
  "thin": InfoSquareIconThin,
};

export const InfoSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InfoSquareVariants[variant as keyof typeof InfoSquareVariants]
      ?? InfoSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InfoSquareIcon instead. */
export { InfoSquareIcon as InfoSquare };

const InhalerVariants = {
  "default": InhalerIconDefault,
  "light": InhalerIconLight,
  "regular": InhalerIconRegular,
  "thin": InhalerIconThin,
};

export const InhalerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InhalerVariants[variant as keyof typeof InhalerVariants]
      ?? InhalerVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InhalerIcon instead. */
export { InhalerIcon as Inhaler };

const InputNumericVariants = {
  "default": InputNumericIconDefault,
  "light": InputNumericIconLight,
  "regular": InputNumericIconRegular,
  "thin": InputNumericIconThin,
};

export const InputNumericIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InputNumericVariants[variant as keyof typeof InputNumericVariants]
      ?? InputNumericVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InputNumericIcon instead. */
export { InputNumericIcon as InputNumeric };

const InputPasswordVariants = {
  "default": InputPasswordIconDefault,
  "light": InputPasswordIconLight,
  "regular": InputPasswordIconRegular,
  "thin": InputPasswordIconThin,
};

export const InputPasswordIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InputPasswordVariants[variant as keyof typeof InputPasswordVariants]
      ?? InputPasswordVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InputPasswordIcon instead. */
export { InputPasswordIcon as InputPassword };

const InputPipeVariants = {
  "default": InputPipeIconDefault,
  "light": InputPipeIconLight,
  "regular": InputPipeIconRegular,
  "thin": InputPipeIconThin,
};

export const InputPipeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InputPipeVariants[variant as keyof typeof InputPipeVariants]
      ?? InputPipeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InputPipeIcon instead. */
export { InputPipeIcon as InputPipe };

const InputTextVariants = {
  "default": InputTextIconDefault,
  "light": InputTextIconLight,
  "regular": InputTextIconRegular,
  "thin": InputTextIconThin,
};

export const InputTextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InputTextVariants[variant as keyof typeof InputTextVariants]
      ?? InputTextVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InputTextIcon instead. */
export { InputTextIcon as InputText };

const IntegralVariants = {
  "light": IntegralIconLight,
  "regular": IntegralIconRegular,
  "thin": IntegralIconThin,
};

export const IntegralIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IntegralVariants[variant as keyof typeof IntegralVariants]
      ?? IntegralVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IntegralIcon instead. */
export { IntegralIcon as Integral };

const InterrobangVariants = {
  "default": InterrobangIconDefault,
  "light": InterrobangIconLight,
  "regular": InterrobangIconRegular,
  "thin": InterrobangIconThin,
};

export const InterrobangIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InterrobangVariants[variant as keyof typeof InterrobangVariants]
      ?? InterrobangVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InterrobangIcon instead. */
export { InterrobangIcon as Interrobang };

const IntersectionVariants = {
  "light": IntersectionIconLight,
  "regular": IntersectionIconRegular,
  "thin": IntersectionIconThin,
};

export const IntersectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IntersectionVariants[variant as keyof typeof IntersectionVariants]
      ?? IntersectionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IntersectionIcon instead. */
export { IntersectionIcon as Intersection };

const InventoryVariants = {
  "default": InventoryIconDefault,
  "light": InventoryIconLight,
  "regular": InventoryIconRegular,
  "thin": InventoryIconThin,
};

export const InventoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = InventoryVariants[variant as keyof typeof InventoryVariants]
      ?? InventoryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use InventoryIcon instead. */
export { InventoryIcon as Inventory };

const IslandTreePalmVariants = {
  "default": IslandTreePalmIconDefault,
  "light": IslandTreePalmIconLight,
  "regular": IslandTreePalmIconRegular,
  "thin": IslandTreePalmIconThin,
};

export const IslandTreePalmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = IslandTreePalmVariants[variant as keyof typeof IslandTreePalmVariants]
      ?? IslandTreePalmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use IslandTreePalmIcon instead. */
export { IslandTreePalmIcon as IslandTreePalm };

const ItalicVariants = {
  "light": ItalicIconLight,
  "regular": ItalicIconRegular,
  "thin": ItalicIconThin,
};

export const ItalicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ItalicVariants[variant as keyof typeof ItalicVariants]
      ?? ItalicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ItalicIcon instead. */
export { ItalicIcon as Italic };
