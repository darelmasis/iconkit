import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShareAltSquareIconLight as ShareAltSquareIconLightClassic, ShareAltSquareIconRegular as ShareAltSquareIconRegularClassic, ShareAltSquareIconSolid as ShareAltSquareIconSolidClassic, ShareAltSquareIconThin as ShareAltSquareIconThinClassic } from "../static/classic/s.js";
import { ShareAltSquareIconDefault as ShareAltSquareIconDefaultDuotone, ShareAltSquareIconLight as ShareAltSquareIconLightDuotone, ShareAltSquareIconRegular as ShareAltSquareIconRegularDuotone, ShareAltSquareIconThin as ShareAltSquareIconThinDuotone } from "../static/duotone/s.js";
import { ShareAltSquareIconLight as ShareAltSquareIconLightSharp, ShareAltSquareIconRegular as ShareAltSquareIconRegularSharp, ShareAltSquareIconSolid as ShareAltSquareIconSolidSharp, ShareAltSquareIconThin as ShareAltSquareIconThinSharp } from "../static/sharp/s.js";
import { ShareAltSquareIconLight as ShareAltSquareIconLightSharpDuotone, ShareAltSquareIconRegular as ShareAltSquareIconRegularSharpDuotone, ShareAltSquareIconSolid as ShareAltSquareIconSolidSharpDuotone, ShareAltSquareIconThin as ShareAltSquareIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShareAltSquareIconLightClassic,
    "regular": ShareAltSquareIconRegularClassic,
    "solid": ShareAltSquareIconSolidClassic,
    "thin": ShareAltSquareIconThinClassic,
  },
  "duotone": {
    "default": ShareAltSquareIconDefaultDuotone,
    "light": ShareAltSquareIconLightDuotone,
    "regular": ShareAltSquareIconRegularDuotone,
    "thin": ShareAltSquareIconThinDuotone,
  },
  "sharp": {
    "light": ShareAltSquareIconLightSharp,
    "regular": ShareAltSquareIconRegularSharp,
    "solid": ShareAltSquareIconSolidSharp,
    "thin": ShareAltSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShareAltSquareIconLightSharpDuotone,
    "regular": ShareAltSquareIconRegularSharpDuotone,
    "solid": ShareAltSquareIconSolidSharpDuotone,
    "thin": ShareAltSquareIconThinSharpDuotone,
  },
};

export const ShareAltSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
