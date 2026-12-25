import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderArrowRightIconLight as FolderArrowRightIconLightClassic, FolderArrowRightIconRegular as FolderArrowRightIconRegularClassic, FolderArrowRightIconSolid as FolderArrowRightIconSolidClassic, FolderArrowRightIconThin as FolderArrowRightIconThinClassic } from "../static/classic/f.js";
import { FolderArrowRightIconDefault as FolderArrowRightIconDefaultDuotone, FolderArrowRightIconLight as FolderArrowRightIconLightDuotone, FolderArrowRightIconRegular as FolderArrowRightIconRegularDuotone, FolderArrowRightIconThin as FolderArrowRightIconThinDuotone } from "../static/duotone/f.js";
import { FolderArrowRightIconLight as FolderArrowRightIconLightSharp, FolderArrowRightIconRegular as FolderArrowRightIconRegularSharp, FolderArrowRightIconSolid as FolderArrowRightIconSolidSharp, FolderArrowRightIconThin as FolderArrowRightIconThinSharp } from "../static/sharp/f.js";
import { FolderArrowRightIconLight as FolderArrowRightIconLightSharpDuotone, FolderArrowRightIconRegular as FolderArrowRightIconRegularSharpDuotone, FolderArrowRightIconSolid as FolderArrowRightIconSolidSharpDuotone, FolderArrowRightIconThin as FolderArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderArrowRightIconLightClassic,
    "regular": FolderArrowRightIconRegularClassic,
    "solid": FolderArrowRightIconSolidClassic,
    "thin": FolderArrowRightIconThinClassic,
  },
  "duotone": {
    "default": FolderArrowRightIconDefaultDuotone,
    "light": FolderArrowRightIconLightDuotone,
    "regular": FolderArrowRightIconRegularDuotone,
    "thin": FolderArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": FolderArrowRightIconLightSharp,
    "regular": FolderArrowRightIconRegularSharp,
    "solid": FolderArrowRightIconSolidSharp,
    "thin": FolderArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderArrowRightIconLightSharpDuotone,
    "regular": FolderArrowRightIconRegularSharpDuotone,
    "solid": FolderArrowRightIconSolidSharpDuotone,
    "thin": FolderArrowRightIconThinSharpDuotone,
  },
};

export const FolderArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
