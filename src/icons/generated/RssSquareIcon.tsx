import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RssSquareIconLight as RssSquareIconLightClassic, RssSquareIconRegular as RssSquareIconRegularClassic, RssSquareIconSolid as RssSquareIconSolidClassic, RssSquareIconThin as RssSquareIconThinClassic } from "../static/classic/r.js";
import { RssSquareIconDefault as RssSquareIconDefaultDuotone, RssSquareIconLight as RssSquareIconLightDuotone, RssSquareIconRegular as RssSquareIconRegularDuotone, RssSquareIconThin as RssSquareIconThinDuotone } from "../static/duotone/r.js";
import { RssSquareIconLight as RssSquareIconLightSharp, RssSquareIconRegular as RssSquareIconRegularSharp, RssSquareIconSolid as RssSquareIconSolidSharp, RssSquareIconThin as RssSquareIconThinSharp } from "../static/sharp/r.js";
import { RssSquareIconLight as RssSquareIconLightSharpDuotone, RssSquareIconRegular as RssSquareIconRegularSharpDuotone, RssSquareIconSolid as RssSquareIconSolidSharpDuotone, RssSquareIconThin as RssSquareIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RssSquareIconLightClassic,
    "regular": RssSquareIconRegularClassic,
    "solid": RssSquareIconSolidClassic,
    "thin": RssSquareIconThinClassic,
  },
  "duotone": {
    "default": RssSquareIconDefaultDuotone,
    "light": RssSquareIconLightDuotone,
    "regular": RssSquareIconRegularDuotone,
    "thin": RssSquareIconThinDuotone,
  },
  "sharp": {
    "light": RssSquareIconLightSharp,
    "regular": RssSquareIconRegularSharp,
    "solid": RssSquareIconSolidSharp,
    "thin": RssSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": RssSquareIconLightSharpDuotone,
    "regular": RssSquareIconRegularSharpDuotone,
    "solid": RssSquareIconSolidSharpDuotone,
    "thin": RssSquareIconThinSharpDuotone,
  },
};

export const RssSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
