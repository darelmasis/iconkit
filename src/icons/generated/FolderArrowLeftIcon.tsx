import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderArrowLeftIconLight as FolderArrowLeftIconLightClassic, FolderArrowLeftIconRegular as FolderArrowLeftIconRegularClassic, FolderArrowLeftIconSolid as FolderArrowLeftIconSolidClassic, FolderArrowLeftIconThin as FolderArrowLeftIconThinClassic } from "../static/classic/f.js";
import { FolderArrowLeftIconDefault as FolderArrowLeftIconDefaultDuotone, FolderArrowLeftIconLight as FolderArrowLeftIconLightDuotone, FolderArrowLeftIconRegular as FolderArrowLeftIconRegularDuotone, FolderArrowLeftIconThin as FolderArrowLeftIconThinDuotone } from "../static/duotone/f.js";
import { FolderArrowLeftIconLight as FolderArrowLeftIconLightSharp, FolderArrowLeftIconRegular as FolderArrowLeftIconRegularSharp, FolderArrowLeftIconSolid as FolderArrowLeftIconSolidSharp, FolderArrowLeftIconThin as FolderArrowLeftIconThinSharp } from "../static/sharp/f.js";
import { FolderArrowLeftIconLight as FolderArrowLeftIconLightSharpDuotone, FolderArrowLeftIconRegular as FolderArrowLeftIconRegularSharpDuotone, FolderArrowLeftIconSolid as FolderArrowLeftIconSolidSharpDuotone, FolderArrowLeftIconThin as FolderArrowLeftIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderArrowLeftIconLightClassic,
    "regular": FolderArrowLeftIconRegularClassic,
    "solid": FolderArrowLeftIconSolidClassic,
    "thin": FolderArrowLeftIconThinClassic,
  },
  "duotone": {
    "default": FolderArrowLeftIconDefaultDuotone,
    "light": FolderArrowLeftIconLightDuotone,
    "regular": FolderArrowLeftIconRegularDuotone,
    "thin": FolderArrowLeftIconThinDuotone,
  },
  "sharp": {
    "light": FolderArrowLeftIconLightSharp,
    "regular": FolderArrowLeftIconRegularSharp,
    "solid": FolderArrowLeftIconSolidSharp,
    "thin": FolderArrowLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderArrowLeftIconLightSharpDuotone,
    "regular": FolderArrowLeftIconRegularSharpDuotone,
    "solid": FolderArrowLeftIconSolidSharpDuotone,
    "thin": FolderArrowLeftIconThinSharpDuotone,
  },
};

export const FolderArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
