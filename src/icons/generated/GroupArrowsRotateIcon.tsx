import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GroupArrowsRotateIconLight as GroupArrowsRotateIconLightClassic, GroupArrowsRotateIconRegular as GroupArrowsRotateIconRegularClassic, GroupArrowsRotateIconSolid as GroupArrowsRotateIconSolidClassic, GroupArrowsRotateIconThin as GroupArrowsRotateIconThinClassic } from "../static/classic/g.js";
import { GroupArrowsRotateIconDefault as GroupArrowsRotateIconDefaultDuotone, GroupArrowsRotateIconLight as GroupArrowsRotateIconLightDuotone, GroupArrowsRotateIconRegular as GroupArrowsRotateIconRegularDuotone, GroupArrowsRotateIconThin as GroupArrowsRotateIconThinDuotone } from "../static/duotone/g.js";
import { GroupArrowsRotateIconLight as GroupArrowsRotateIconLightSharp, GroupArrowsRotateIconRegular as GroupArrowsRotateIconRegularSharp, GroupArrowsRotateIconSolid as GroupArrowsRotateIconSolidSharp, GroupArrowsRotateIconThin as GroupArrowsRotateIconThinSharp } from "../static/sharp/g.js";
import { GroupArrowsRotateIconLight as GroupArrowsRotateIconLightSharpDuotone, GroupArrowsRotateIconRegular as GroupArrowsRotateIconRegularSharpDuotone, GroupArrowsRotateIconSolid as GroupArrowsRotateIconSolidSharpDuotone, GroupArrowsRotateIconThin as GroupArrowsRotateIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GroupArrowsRotateIconLightClassic,
    "regular": GroupArrowsRotateIconRegularClassic,
    "solid": GroupArrowsRotateIconSolidClassic,
    "thin": GroupArrowsRotateIconThinClassic,
  },
  "duotone": {
    "default": GroupArrowsRotateIconDefaultDuotone,
    "light": GroupArrowsRotateIconLightDuotone,
    "regular": GroupArrowsRotateIconRegularDuotone,
    "thin": GroupArrowsRotateIconThinDuotone,
  },
  "sharp": {
    "light": GroupArrowsRotateIconLightSharp,
    "regular": GroupArrowsRotateIconRegularSharp,
    "solid": GroupArrowsRotateIconSolidSharp,
    "thin": GroupArrowsRotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": GroupArrowsRotateIconLightSharpDuotone,
    "regular": GroupArrowsRotateIconRegularSharpDuotone,
    "solid": GroupArrowsRotateIconSolidSharpDuotone,
    "thin": GroupArrowsRotateIconThinSharpDuotone,
  },
};

export const GroupArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
