import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PopcornIconLight as PopcornIconLightClassic, PopcornIconRegular as PopcornIconRegularClassic, PopcornIconSolid as PopcornIconSolidClassic, PopcornIconThin as PopcornIconThinClassic } from "../static/classic/p.js";
import { PopcornIconDefault as PopcornIconDefaultDuotone, PopcornIconLight as PopcornIconLightDuotone, PopcornIconRegular as PopcornIconRegularDuotone, PopcornIconThin as PopcornIconThinDuotone } from "../static/duotone/p.js";
import { PopcornIconLight as PopcornIconLightSharp, PopcornIconRegular as PopcornIconRegularSharp, PopcornIconSolid as PopcornIconSolidSharp, PopcornIconThin as PopcornIconThinSharp } from "../static/sharp/p.js";
import { PopcornIconLight as PopcornIconLightSharpDuotone, PopcornIconRegular as PopcornIconRegularSharpDuotone, PopcornIconSolid as PopcornIconSolidSharpDuotone, PopcornIconThin as PopcornIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PopcornIconLightClassic,
    "regular": PopcornIconRegularClassic,
    "solid": PopcornIconSolidClassic,
    "thin": PopcornIconThinClassic,
  },
  "duotone": {
    "default": PopcornIconDefaultDuotone,
    "light": PopcornIconLightDuotone,
    "regular": PopcornIconRegularDuotone,
    "thin": PopcornIconThinDuotone,
  },
  "sharp": {
    "light": PopcornIconLightSharp,
    "regular": PopcornIconRegularSharp,
    "solid": PopcornIconSolidSharp,
    "thin": PopcornIconThinSharp,
  },
  "sharp-duotone": {
    "light": PopcornIconLightSharpDuotone,
    "regular": PopcornIconRegularSharpDuotone,
    "solid": PopcornIconSolidSharpDuotone,
    "thin": PopcornIconThinSharpDuotone,
  },
};

export const PopcornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
