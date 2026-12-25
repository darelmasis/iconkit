import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BadgeIconLight as BadgeIconLightClassic, BadgeIconRegular as BadgeIconRegularClassic, BadgeIconSolid as BadgeIconSolidClassic, BadgeIconThin as BadgeIconThinClassic } from "../static/classic/b.js";
import { BadgeIconLight as BadgeIconLightDuotone, BadgeIconRegular as BadgeIconRegularDuotone, BadgeIconThin as BadgeIconThinDuotone } from "../static/duotone/b.js";
import { BadgeIconLight as BadgeIconLightSharp, BadgeIconRegular as BadgeIconRegularSharp, BadgeIconSolid as BadgeIconSolidSharp, BadgeIconThin as BadgeIconThinSharp } from "../static/sharp/b.js";
import { BadgeIconLight as BadgeIconLightSharpDuotone, BadgeIconRegular as BadgeIconRegularSharpDuotone, BadgeIconThin as BadgeIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BadgeIconLightClassic,
    "regular": BadgeIconRegularClassic,
    "solid": BadgeIconSolidClassic,
    "thin": BadgeIconThinClassic,
  },
  "duotone": {
    "light": BadgeIconLightDuotone,
    "regular": BadgeIconRegularDuotone,
    "thin": BadgeIconThinDuotone,
  },
  "sharp": {
    "light": BadgeIconLightSharp,
    "regular": BadgeIconRegularSharp,
    "solid": BadgeIconSolidSharp,
    "thin": BadgeIconThinSharp,
  },
  "sharp-duotone": {
    "light": BadgeIconLightSharpDuotone,
    "regular": BadgeIconRegularSharpDuotone,
    "thin": BadgeIconThinSharpDuotone,
  },
};

export const BadgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
