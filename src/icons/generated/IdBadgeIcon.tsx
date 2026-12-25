import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IdBadgeIconLight as IdBadgeIconLightClassic, IdBadgeIconRegular as IdBadgeIconRegularClassic, IdBadgeIconSolid as IdBadgeIconSolidClassic, IdBadgeIconThin as IdBadgeIconThinClassic } from "../static/classic/i.js";
import { IdBadgeIconDefault as IdBadgeIconDefaultDuotone, IdBadgeIconLight as IdBadgeIconLightDuotone, IdBadgeIconRegular as IdBadgeIconRegularDuotone, IdBadgeIconThin as IdBadgeIconThinDuotone } from "../static/duotone/i.js";
import { IdBadgeIconLight as IdBadgeIconLightSharp, IdBadgeIconRegular as IdBadgeIconRegularSharp, IdBadgeIconSolid as IdBadgeIconSolidSharp, IdBadgeIconThin as IdBadgeIconThinSharp } from "../static/sharp/i.js";
import { IdBadgeIconLight as IdBadgeIconLightSharpDuotone, IdBadgeIconRegular as IdBadgeIconRegularSharpDuotone, IdBadgeIconSolid as IdBadgeIconSolidSharpDuotone, IdBadgeIconThin as IdBadgeIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IdBadgeIconLightClassic,
    "regular": IdBadgeIconRegularClassic,
    "solid": IdBadgeIconSolidClassic,
    "thin": IdBadgeIconThinClassic,
  },
  "duotone": {
    "default": IdBadgeIconDefaultDuotone,
    "light": IdBadgeIconLightDuotone,
    "regular": IdBadgeIconRegularDuotone,
    "thin": IdBadgeIconThinDuotone,
  },
  "sharp": {
    "light": IdBadgeIconLightSharp,
    "regular": IdBadgeIconRegularSharp,
    "solid": IdBadgeIconSolidSharp,
    "thin": IdBadgeIconThinSharp,
  },
  "sharp-duotone": {
    "light": IdBadgeIconLightSharpDuotone,
    "regular": IdBadgeIconRegularSharpDuotone,
    "solid": IdBadgeIconSolidSharpDuotone,
    "thin": IdBadgeIconThinSharpDuotone,
  },
};

export const IdBadgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
