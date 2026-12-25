import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BadgePercentIconLight as BadgePercentIconLightClassic, BadgePercentIconRegular as BadgePercentIconRegularClassic, BadgePercentIconSolid as BadgePercentIconSolidClassic, BadgePercentIconThin as BadgePercentIconThinClassic } from "../static/classic/b.js";
import { BadgePercentIconDefault as BadgePercentIconDefaultDuotone, BadgePercentIconLight as BadgePercentIconLightDuotone, BadgePercentIconRegular as BadgePercentIconRegularDuotone, BadgePercentIconThin as BadgePercentIconThinDuotone } from "../static/duotone/b.js";
import { BadgePercentIconLight as BadgePercentIconLightSharp, BadgePercentIconRegular as BadgePercentIconRegularSharp, BadgePercentIconSolid as BadgePercentIconSolidSharp, BadgePercentIconThin as BadgePercentIconThinSharp } from "../static/sharp/b.js";
import { BadgePercentIconLight as BadgePercentIconLightSharpDuotone, BadgePercentIconRegular as BadgePercentIconRegularSharpDuotone, BadgePercentIconSolid as BadgePercentIconSolidSharpDuotone, BadgePercentIconThin as BadgePercentIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BadgePercentIconLightClassic,
    "regular": BadgePercentIconRegularClassic,
    "solid": BadgePercentIconSolidClassic,
    "thin": BadgePercentIconThinClassic,
  },
  "duotone": {
    "default": BadgePercentIconDefaultDuotone,
    "light": BadgePercentIconLightDuotone,
    "regular": BadgePercentIconRegularDuotone,
    "thin": BadgePercentIconThinDuotone,
  },
  "sharp": {
    "light": BadgePercentIconLightSharp,
    "regular": BadgePercentIconRegularSharp,
    "solid": BadgePercentIconSolidSharp,
    "thin": BadgePercentIconThinSharp,
  },
  "sharp-duotone": {
    "light": BadgePercentIconLightSharpDuotone,
    "regular": BadgePercentIconRegularSharpDuotone,
    "solid": BadgePercentIconSolidSharpDuotone,
    "thin": BadgePercentIconThinSharpDuotone,
  },
};

export const BadgePercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
