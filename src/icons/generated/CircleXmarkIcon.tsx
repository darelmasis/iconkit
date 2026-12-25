import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleXmarkIconLight as CircleXmarkIconLightClassic, CircleXmarkIconRegular as CircleXmarkIconRegularClassic, CircleXmarkIconSolid as CircleXmarkIconSolidClassic, CircleXmarkIconThin as CircleXmarkIconThinClassic } from "../static/classic/c.js";
import { CircleXmarkIconDefault as CircleXmarkIconDefaultDuotone, CircleXmarkIconLight as CircleXmarkIconLightDuotone, CircleXmarkIconRegular as CircleXmarkIconRegularDuotone, CircleXmarkIconThin as CircleXmarkIconThinDuotone } from "../static/duotone/c.js";
import { CircleXmarkIconDuoRegular as CircleXmarkIconDuoRegularJelly, CircleXmarkIconFillRegular as CircleXmarkIconFillRegularJelly, CircleXmarkIconRegular as CircleXmarkIconRegularJelly } from "../static/jelly/c.js";
import { CircleXmarkIconRegular as CircleXmarkIconRegularPixel } from "../static/pixel/c.js";
import { CircleXmarkIconLight as CircleXmarkIconLightSharp, CircleXmarkIconRegular as CircleXmarkIconRegularSharp, CircleXmarkIconSolid as CircleXmarkIconSolidSharp, CircleXmarkIconThin as CircleXmarkIconThinSharp } from "../static/sharp/c.js";
import { CircleXmarkIconLight as CircleXmarkIconLightSharpDuotone, CircleXmarkIconRegular as CircleXmarkIconRegularSharpDuotone, CircleXmarkIconSolid as CircleXmarkIconSolidSharpDuotone, CircleXmarkIconThin as CircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleXmarkIconLightClassic,
    "regular": CircleXmarkIconRegularClassic,
    "solid": CircleXmarkIconSolidClassic,
    "thin": CircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": CircleXmarkIconDefaultDuotone,
    "light": CircleXmarkIconLightDuotone,
    "regular": CircleXmarkIconRegularDuotone,
    "thin": CircleXmarkIconThinDuotone,
  },
  "jelly": {
    "duo-regular": CircleXmarkIconDuoRegularJelly,
    "fill-regular": CircleXmarkIconFillRegularJelly,
    "regular": CircleXmarkIconRegularJelly,
  },
  "pixel": {
    "regular": CircleXmarkIconRegularPixel,
  },
  "sharp": {
    "light": CircleXmarkIconLightSharp,
    "regular": CircleXmarkIconRegularSharp,
    "solid": CircleXmarkIconSolidSharp,
    "thin": CircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleXmarkIconLightSharpDuotone,
    "regular": CircleXmarkIconRegularSharpDuotone,
    "solid": CircleXmarkIconSolidSharpDuotone,
    "thin": CircleXmarkIconThinSharpDuotone,
  },
};

export const CircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
