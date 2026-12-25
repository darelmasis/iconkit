import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePesetaIconLight as CirclePesetaIconLightClassic, CirclePesetaIconRegular as CirclePesetaIconRegularClassic, CirclePesetaIconSolid as CirclePesetaIconSolidClassic, CirclePesetaIconThin as CirclePesetaIconThinClassic } from "../static/classic/c.js";
import { CirclePesetaIconDefault as CirclePesetaIconDefaultDuotone, CirclePesetaIconLight as CirclePesetaIconLightDuotone, CirclePesetaIconRegular as CirclePesetaIconRegularDuotone, CirclePesetaIconThin as CirclePesetaIconThinDuotone } from "../static/duotone/c.js";
import { CirclePesetaIconLight as CirclePesetaIconLightSharp, CirclePesetaIconRegular as CirclePesetaIconRegularSharp, CirclePesetaIconSolid as CirclePesetaIconSolidSharp, CirclePesetaIconThin as CirclePesetaIconThinSharp } from "../static/sharp/c.js";
import { CirclePesetaIconLight as CirclePesetaIconLightSharpDuotone, CirclePesetaIconRegular as CirclePesetaIconRegularSharpDuotone, CirclePesetaIconSolid as CirclePesetaIconSolidSharpDuotone, CirclePesetaIconThin as CirclePesetaIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePesetaIconLightClassic,
    "regular": CirclePesetaIconRegularClassic,
    "solid": CirclePesetaIconSolidClassic,
    "thin": CirclePesetaIconThinClassic,
  },
  "duotone": {
    "default": CirclePesetaIconDefaultDuotone,
    "light": CirclePesetaIconLightDuotone,
    "regular": CirclePesetaIconRegularDuotone,
    "thin": CirclePesetaIconThinDuotone,
  },
  "sharp": {
    "light": CirclePesetaIconLightSharp,
    "regular": CirclePesetaIconRegularSharp,
    "solid": CirclePesetaIconSolidSharp,
    "thin": CirclePesetaIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePesetaIconLightSharpDuotone,
    "regular": CirclePesetaIconRegularSharpDuotone,
    "solid": CirclePesetaIconSolidSharpDuotone,
    "thin": CirclePesetaIconThinSharpDuotone,
  },
};

export const CirclePesetaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
