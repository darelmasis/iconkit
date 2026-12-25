import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  IIconLight,
  IIconRegular,
  IIconSolid,
  IIconThin,
  ICursorIconLight,
  ICursorIconRegular,
  ICursorIconSolid,
  ICursorIconThin,
  IceCreamIconLight,
  IceCreamIconRegular,
  IceCreamIconSolid,
  IceCreamIconThin,
  IceSkateIconLight,
  IceSkateIconRegular,
  IceSkateIconSolid,
  IceSkateIconThin,
  IciclesIconLight,
  IciclesIconRegular,
  IciclesIconSolid,
  IciclesIconThin,
  IconsAltIconLight,
  IconsAltIconRegular,
  IconsAltIconSolid,
  IconsAltIconThin,
  IdBadgeIconLight,
  IdBadgeIconRegular,
  IdBadgeIconSolid,
  IdBadgeIconThin,
  IdCardAltIconLight,
  IdCardAltIconRegular,
  IdCardAltIconSolid,
  IdCardAltIconThin,
  IglooIconLight,
  IglooIconRegular,
  IglooIconSolid,
  IglooIconThin,
  IlsIconLight,
  IlsIconRegular,
  IlsIconSolid,
  IlsIconThin,
  ImageIconLight,
  ImageIconRegular,
  ImageIconSolid,
  ImageIconThin,
  ImageBrokenIconLight,
  ImageBrokenIconRegular,
  ImageBrokenIconSolid,
  ImageBrokenIconThin,
  ImageCircleArrowDownIconLight,
  ImageCircleArrowDownIconRegular,
  ImageCircleArrowDownIconSolid,
  ImageCircleArrowDownIconThin,
  ImageCircleCheckIconLight,
  ImageCircleCheckIconRegular,
  ImageCircleCheckIconSolid,
  ImageCircleCheckIconThin,
  ImageCirclePlusIconLight,
  ImageCirclePlusIconRegular,
  ImageCirclePlusIconSolid,
  ImageCirclePlusIconThin,
  ImageCircleXmarkIconLight,
  ImageCircleXmarkIconRegular,
  ImageCircleXmarkIconSolid,
  ImageCircleXmarkIconThin,
  ImageLandscapeIconLight,
  ImageLandscapeIconRegular,
  ImageLandscapeIconSolid,
  ImageLandscapeIconThin,
  ImageMusicIconLight,
  ImageMusicIconRegular,
  ImageMusicIconSolid,
  ImageMusicIconThin,
  ImagePolaroidIconLight,
  ImagePolaroidIconRegular,
  ImagePolaroidIconSolid,
  ImagePolaroidIconThin,
  ImagePolaroidUserIconLight,
  ImagePolaroidUserIconRegular,
  ImagePolaroidUserIconSolid,
  ImagePolaroidUserIconThin,
  ImagePortraitIconLight,
  ImagePortraitIconRegular,
  ImagePortraitIconSolid,
  ImagePortraitIconThin,
  ImageSlashIconLight,
  ImageSlashIconRegular,
  ImageSlashIconSolid,
  ImageSlashIconThin,
  ImageStackIconLight,
  ImageStackIconRegular,
  ImageStackIconSolid,
  ImageStackIconThin,
  ImageUserIconLight,
  ImageUserIconRegular,
  ImageUserIconSolid,
  ImageUserIconThin,
  ImagesIconLight,
  ImagesIconRegular,
  ImagesIconSolid,
  ImagesIconThin,
  ImagesUserIconLight,
  ImagesUserIconRegular,
  ImagesUserIconSolid,
  ImagesUserIconThin,
  InboxIconLight,
  InboxIconRegular,
  InboxIconSolid,
  InboxIconThin,
  InboxArrowDownIconLight,
  InboxArrowDownIconRegular,
  InboxArrowDownIconSolid,
  InboxArrowDownIconThin,
  InboxArrowUpIconLight,
  InboxArrowUpIconRegular,
  InboxArrowUpIconSolid,
  InboxArrowUpIconThin,
  InboxFullIconLight,
  InboxFullIconRegular,
  InboxFullIconSolid,
  InboxFullIconThin,
  InboxesIconLight,
  InboxesIconRegular,
  InboxesIconSolid,
  InboxesIconThin,
  IndentIconLight,
  IndentIconRegular,
  IndentIconSolid,
  IndentIconThin,
  IndianRupeeIconLight,
  IndianRupeeIconRegular,
  IndianRupeeIconSolid,
  IndianRupeeIconThin,
  IndustryIconLight,
  IndustryIconRegular,
  IndustryIconSolid,
  IndustryIconThin,
  IndustryAltIconLight,
  IndustryAltIconRegular,
  IndustryAltIconSolid,
  IndustryAltIconThin,
  InfinityIconLight,
  InfinityIconRegular,
  InfinityIconSolid,
  InfinityIconThin,
  InfoIconLight,
  InfoIconRegular,
  InfoIconSolid,
  InfoIconThin,
  InfoSquareIconLight,
  InfoSquareIconRegular,
  InfoSquareIconSolid,
  InfoSquareIconThin,
  InhalerIconLight,
  InhalerIconRegular,
  InhalerIconSolid,
  InhalerIconThin,
  InputNumericIconLight,
  InputNumericIconRegular,
  InputNumericIconSolid,
  InputNumericIconThin,
  InputPasswordIconLight,
  InputPasswordIconRegular,
  InputPasswordIconSolid,
  InputPasswordIconThin,
  InputPipeIconLight,
  InputPipeIconRegular,
  InputPipeIconSolid,
  InputPipeIconThin,
  InputTextIconLight,
  InputTextIconRegular,
  InputTextIconSolid,
  InputTextIconThin,
  IntegralIconLight,
  IntegralIconRegular,
  IntegralIconSolid,
  IntegralIconThin,
  InterrobangIconLight,
  InterrobangIconRegular,
  InterrobangIconSolid,
  InterrobangIconThin,
  IntersectionIconLight,
  IntersectionIconRegular,
  IntersectionIconSolid,
  IntersectionIconThin,
  InventoryIconLight,
  InventoryIconRegular,
  InventoryIconSolid,
  InventoryIconThin,
  IslandTreePalmIconLight,
  IslandTreePalmIconRegular,
  IslandTreePalmIconSolid,
  IslandTreePalmIconThin,
  ItalicIconLight,
  ItalicIconRegular,
  ItalicIconSolid,
  ItalicIconThin,
} from "../../../icons/static/classic/i.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const IVariants = {
  "light": IIconLight,
  "regular": IIconRegular,
  "solid": IIconSolid,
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
  "light": ICursorIconLight,
  "regular": ICursorIconRegular,
  "solid": ICursorIconSolid,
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
  "light": IceCreamIconLight,
  "regular": IceCreamIconRegular,
  "solid": IceCreamIconSolid,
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
  "light": IceSkateIconLight,
  "regular": IceSkateIconRegular,
  "solid": IceSkateIconSolid,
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
  "light": IciclesIconLight,
  "regular": IciclesIconRegular,
  "solid": IciclesIconSolid,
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
  "light": IconsAltIconLight,
  "regular": IconsAltIconRegular,
  "solid": IconsAltIconSolid,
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
  "light": IdBadgeIconLight,
  "regular": IdBadgeIconRegular,
  "solid": IdBadgeIconSolid,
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
  "light": IdCardAltIconLight,
  "regular": IdCardAltIconRegular,
  "solid": IdCardAltIconSolid,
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
  "light": IglooIconLight,
  "regular": IglooIconRegular,
  "solid": IglooIconSolid,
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
  "light": IlsIconLight,
  "regular": IlsIconRegular,
  "solid": IlsIconSolid,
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
  "light": ImageIconLight,
  "regular": ImageIconRegular,
  "solid": ImageIconSolid,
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
  "light": ImageBrokenIconLight,
  "regular": ImageBrokenIconRegular,
  "solid": ImageBrokenIconSolid,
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
  "light": ImageCircleArrowDownIconLight,
  "regular": ImageCircleArrowDownIconRegular,
  "solid": ImageCircleArrowDownIconSolid,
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
  "light": ImageCircleCheckIconLight,
  "regular": ImageCircleCheckIconRegular,
  "solid": ImageCircleCheckIconSolid,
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
  "light": ImageCirclePlusIconLight,
  "regular": ImageCirclePlusIconRegular,
  "solid": ImageCirclePlusIconSolid,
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
  "light": ImageCircleXmarkIconLight,
  "regular": ImageCircleXmarkIconRegular,
  "solid": ImageCircleXmarkIconSolid,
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
  "light": ImageLandscapeIconLight,
  "regular": ImageLandscapeIconRegular,
  "solid": ImageLandscapeIconSolid,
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
  "light": ImageMusicIconLight,
  "regular": ImageMusicIconRegular,
  "solid": ImageMusicIconSolid,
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
  "light": ImagePolaroidIconLight,
  "regular": ImagePolaroidIconRegular,
  "solid": ImagePolaroidIconSolid,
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
  "light": ImagePolaroidUserIconLight,
  "regular": ImagePolaroidUserIconRegular,
  "solid": ImagePolaroidUserIconSolid,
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
  "light": ImagePortraitIconLight,
  "regular": ImagePortraitIconRegular,
  "solid": ImagePortraitIconSolid,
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
  "light": ImageSlashIconLight,
  "regular": ImageSlashIconRegular,
  "solid": ImageSlashIconSolid,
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
  "light": ImageStackIconLight,
  "regular": ImageStackIconRegular,
  "solid": ImageStackIconSolid,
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
  "light": ImageUserIconLight,
  "regular": ImageUserIconRegular,
  "solid": ImageUserIconSolid,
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
  "light": ImagesIconLight,
  "regular": ImagesIconRegular,
  "solid": ImagesIconSolid,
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
  "light": ImagesUserIconLight,
  "regular": ImagesUserIconRegular,
  "solid": ImagesUserIconSolid,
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
  "light": InboxIconLight,
  "regular": InboxIconRegular,
  "solid": InboxIconSolid,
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
  "light": InboxArrowDownIconLight,
  "regular": InboxArrowDownIconRegular,
  "solid": InboxArrowDownIconSolid,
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
  "light": InboxArrowUpIconLight,
  "regular": InboxArrowUpIconRegular,
  "solid": InboxArrowUpIconSolid,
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
  "light": InboxFullIconLight,
  "regular": InboxFullIconRegular,
  "solid": InboxFullIconSolid,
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
  "light": InboxesIconLight,
  "regular": InboxesIconRegular,
  "solid": InboxesIconSolid,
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
  "light": IndentIconLight,
  "regular": IndentIconRegular,
  "solid": IndentIconSolid,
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
  "light": IndianRupeeIconLight,
  "regular": IndianRupeeIconRegular,
  "solid": IndianRupeeIconSolid,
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
  "light": IndustryIconLight,
  "regular": IndustryIconRegular,
  "solid": IndustryIconSolid,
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
  "light": IndustryAltIconLight,
  "regular": IndustryAltIconRegular,
  "solid": IndustryAltIconSolid,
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
  "solid": InfinityIconSolid,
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
  "light": InfoIconLight,
  "regular": InfoIconRegular,
  "solid": InfoIconSolid,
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
  "light": InfoSquareIconLight,
  "regular": InfoSquareIconRegular,
  "solid": InfoSquareIconSolid,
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
  "light": InhalerIconLight,
  "regular": InhalerIconRegular,
  "solid": InhalerIconSolid,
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
  "light": InputNumericIconLight,
  "regular": InputNumericIconRegular,
  "solid": InputNumericIconSolid,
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
  "light": InputPasswordIconLight,
  "regular": InputPasswordIconRegular,
  "solid": InputPasswordIconSolid,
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
  "light": InputPipeIconLight,
  "regular": InputPipeIconRegular,
  "solid": InputPipeIconSolid,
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
  "light": InputTextIconLight,
  "regular": InputTextIconRegular,
  "solid": InputTextIconSolid,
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
  "solid": IntegralIconSolid,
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
  "light": InterrobangIconLight,
  "regular": InterrobangIconRegular,
  "solid": InterrobangIconSolid,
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
  "solid": IntersectionIconSolid,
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
  "light": InventoryIconLight,
  "regular": InventoryIconRegular,
  "solid": InventoryIconSolid,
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
  "light": IslandTreePalmIconLight,
  "regular": IslandTreePalmIconRegular,
  "solid": IslandTreePalmIconSolid,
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
  "solid": ItalicIconSolid,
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
