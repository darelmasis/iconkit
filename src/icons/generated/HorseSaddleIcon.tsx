import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HorseSaddleIconLight as HorseSaddleIconLightClassic, HorseSaddleIconRegular as HorseSaddleIconRegularClassic, HorseSaddleIconSolid as HorseSaddleIconSolidClassic, HorseSaddleIconThin as HorseSaddleIconThinClassic } from "../static/classic/h.js";
import { HorseSaddleIconDefault as HorseSaddleIconDefaultDuotone, HorseSaddleIconLight as HorseSaddleIconLightDuotone, HorseSaddleIconRegular as HorseSaddleIconRegularDuotone, HorseSaddleIconThin as HorseSaddleIconThinDuotone } from "../static/duotone/h.js";
import { HorseSaddleIconLight as HorseSaddleIconLightSharp, HorseSaddleIconRegular as HorseSaddleIconRegularSharp, HorseSaddleIconSolid as HorseSaddleIconSolidSharp, HorseSaddleIconThin as HorseSaddleIconThinSharp } from "../static/sharp/h.js";
import { HorseSaddleIconLight as HorseSaddleIconLightSharpDuotone, HorseSaddleIconRegular as HorseSaddleIconRegularSharpDuotone, HorseSaddleIconSolid as HorseSaddleIconSolidSharpDuotone, HorseSaddleIconThin as HorseSaddleIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HorseSaddleIconLightClassic,
    "regular": HorseSaddleIconRegularClassic,
    "solid": HorseSaddleIconSolidClassic,
    "thin": HorseSaddleIconThinClassic,
  },
  "duotone": {
    "default": HorseSaddleIconDefaultDuotone,
    "light": HorseSaddleIconLightDuotone,
    "regular": HorseSaddleIconRegularDuotone,
    "thin": HorseSaddleIconThinDuotone,
  },
  "sharp": {
    "light": HorseSaddleIconLightSharp,
    "regular": HorseSaddleIconRegularSharp,
    "solid": HorseSaddleIconSolidSharp,
    "thin": HorseSaddleIconThinSharp,
  },
  "sharp-duotone": {
    "light": HorseSaddleIconLightSharpDuotone,
    "regular": HorseSaddleIconRegularSharpDuotone,
    "solid": HorseSaddleIconSolidSharpDuotone,
    "thin": HorseSaddleIconThinSharpDuotone,
  },
};

export const HorseSaddleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
