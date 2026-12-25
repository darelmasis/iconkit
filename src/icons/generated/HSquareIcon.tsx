import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HSquareIconLight as HSquareIconLightClassic, HSquareIconRegular as HSquareIconRegularClassic, HSquareIconSolid as HSquareIconSolidClassic, HSquareIconThin as HSquareIconThinClassic } from "../static/classic/h.js";
import { HSquareIconDefault as HSquareIconDefaultDuotone, HSquareIconLight as HSquareIconLightDuotone, HSquareIconRegular as HSquareIconRegularDuotone, HSquareIconThin as HSquareIconThinDuotone } from "../static/duotone/h.js";
import { HSquareIconLight as HSquareIconLightSharp, HSquareIconRegular as HSquareIconRegularSharp, HSquareIconSolid as HSquareIconSolidSharp, HSquareIconThin as HSquareIconThinSharp } from "../static/sharp/h.js";
import { HSquareIconLight as HSquareIconLightSharpDuotone, HSquareIconRegular as HSquareIconRegularSharpDuotone, HSquareIconSolid as HSquareIconSolidSharpDuotone, HSquareIconThin as HSquareIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HSquareIconLightClassic,
    "regular": HSquareIconRegularClassic,
    "solid": HSquareIconSolidClassic,
    "thin": HSquareIconThinClassic,
  },
  "duotone": {
    "default": HSquareIconDefaultDuotone,
    "light": HSquareIconLightDuotone,
    "regular": HSquareIconRegularDuotone,
    "thin": HSquareIconThinDuotone,
  },
  "sharp": {
    "light": HSquareIconLightSharp,
    "regular": HSquareIconRegularSharp,
    "solid": HSquareIconSolidSharp,
    "thin": HSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": HSquareIconLightSharpDuotone,
    "regular": HSquareIconRegularSharpDuotone,
    "solid": HSquareIconSolidSharpDuotone,
    "thin": HSquareIconThinSharpDuotone,
  },
};

export const HSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
