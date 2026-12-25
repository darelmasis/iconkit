import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShareFromSquareIconLight as ShareFromSquareIconLightClassic, ShareFromSquareIconRegular as ShareFromSquareIconRegularClassic, ShareFromSquareIconSolid as ShareFromSquareIconSolidClassic, ShareFromSquareIconThin as ShareFromSquareIconThinClassic } from "../static/classic/s.js";
import { ShareFromSquareIconDefault as ShareFromSquareIconDefaultDuotone, ShareFromSquareIconLight as ShareFromSquareIconLightDuotone, ShareFromSquareIconRegular as ShareFromSquareIconRegularDuotone, ShareFromSquareIconThin as ShareFromSquareIconThinDuotone } from "../static/duotone/s.js";
import { ShareFromSquareIconLight as ShareFromSquareIconLightSharp, ShareFromSquareIconRegular as ShareFromSquareIconRegularSharp, ShareFromSquareIconSolid as ShareFromSquareIconSolidSharp, ShareFromSquareIconThin as ShareFromSquareIconThinSharp } from "../static/sharp/s.js";
import { ShareFromSquareIconLight as ShareFromSquareIconLightSharpDuotone, ShareFromSquareIconRegular as ShareFromSquareIconRegularSharpDuotone, ShareFromSquareIconSolid as ShareFromSquareIconSolidSharpDuotone, ShareFromSquareIconThin as ShareFromSquareIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShareFromSquareIconLightClassic,
    "regular": ShareFromSquareIconRegularClassic,
    "solid": ShareFromSquareIconSolidClassic,
    "thin": ShareFromSquareIconThinClassic,
  },
  "duotone": {
    "default": ShareFromSquareIconDefaultDuotone,
    "light": ShareFromSquareIconLightDuotone,
    "regular": ShareFromSquareIconRegularDuotone,
    "thin": ShareFromSquareIconThinDuotone,
  },
  "sharp": {
    "light": ShareFromSquareIconLightSharp,
    "regular": ShareFromSquareIconRegularSharp,
    "solid": ShareFromSquareIconSolidSharp,
    "thin": ShareFromSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShareFromSquareIconLightSharpDuotone,
    "regular": ShareFromSquareIconRegularSharpDuotone,
    "solid": ShareFromSquareIconSolidSharpDuotone,
    "thin": ShareFromSquareIconThinSharpDuotone,
  },
};

export const ShareFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
