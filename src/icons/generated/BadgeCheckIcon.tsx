import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BadgeCheckIconLight as BadgeCheckIconLightClassic, BadgeCheckIconRegular as BadgeCheckIconRegularClassic, BadgeCheckIconSolid as BadgeCheckIconSolidClassic, BadgeCheckIconThin as BadgeCheckIconThinClassic } from "../static/classic/b.js";
import { BadgeCheckIconDefault as BadgeCheckIconDefaultDuotone, BadgeCheckIconLight as BadgeCheckIconLightDuotone, BadgeCheckIconRegular as BadgeCheckIconRegularDuotone, BadgeCheckIconThin as BadgeCheckIconThinDuotone } from "../static/duotone/b.js";
import { BadgeCheckIconLight as BadgeCheckIconLightSharp, BadgeCheckIconRegular as BadgeCheckIconRegularSharp, BadgeCheckIconSolid as BadgeCheckIconSolidSharp, BadgeCheckIconThin as BadgeCheckIconThinSharp } from "../static/sharp/b.js";
import { BadgeCheckIconLight as BadgeCheckIconLightSharpDuotone, BadgeCheckIconRegular as BadgeCheckIconRegularSharpDuotone, BadgeCheckIconSolid as BadgeCheckIconSolidSharpDuotone, BadgeCheckIconThin as BadgeCheckIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BadgeCheckIconLightClassic,
    "regular": BadgeCheckIconRegularClassic,
    "solid": BadgeCheckIconSolidClassic,
    "thin": BadgeCheckIconThinClassic,
  },
  "duotone": {
    "default": BadgeCheckIconDefaultDuotone,
    "light": BadgeCheckIconLightDuotone,
    "regular": BadgeCheckIconRegularDuotone,
    "thin": BadgeCheckIconThinDuotone,
  },
  "sharp": {
    "light": BadgeCheckIconLightSharp,
    "regular": BadgeCheckIconRegularSharp,
    "solid": BadgeCheckIconSolidSharp,
    "thin": BadgeCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": BadgeCheckIconLightSharpDuotone,
    "regular": BadgeCheckIconRegularSharpDuotone,
    "solid": BadgeCheckIconSolidSharpDuotone,
    "thin": BadgeCheckIconThinSharpDuotone,
  },
};

export const BadgeCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
