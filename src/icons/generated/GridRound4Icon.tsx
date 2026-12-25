import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridRound4IconLight as GridRound4IconLightClassic, GridRound4IconRegular as GridRound4IconRegularClassic, GridRound4IconSolid as GridRound4IconSolidClassic, GridRound4IconThin as GridRound4IconThinClassic } from "../static/classic/g.js";
import { GridRound4IconDefault as GridRound4IconDefaultDuotone, GridRound4IconLight as GridRound4IconLightDuotone, GridRound4IconRegular as GridRound4IconRegularDuotone, GridRound4IconThin as GridRound4IconThinDuotone } from "../static/duotone/g.js";
import { GridRound4IconLight as GridRound4IconLightSharp, GridRound4IconRegular as GridRound4IconRegularSharp, GridRound4IconSolid as GridRound4IconSolidSharp, GridRound4IconThin as GridRound4IconThinSharp } from "../static/sharp/g.js";
import { GridRound4IconLight as GridRound4IconLightSharpDuotone, GridRound4IconRegular as GridRound4IconRegularSharpDuotone, GridRound4IconSolid as GridRound4IconSolidSharpDuotone, GridRound4IconThin as GridRound4IconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridRound4IconLightClassic,
    "regular": GridRound4IconRegularClassic,
    "solid": GridRound4IconSolidClassic,
    "thin": GridRound4IconThinClassic,
  },
  "duotone": {
    "default": GridRound4IconDefaultDuotone,
    "light": GridRound4IconLightDuotone,
    "regular": GridRound4IconRegularDuotone,
    "thin": GridRound4IconThinDuotone,
  },
  "sharp": {
    "light": GridRound4IconLightSharp,
    "regular": GridRound4IconRegularSharp,
    "solid": GridRound4IconSolidSharp,
    "thin": GridRound4IconThinSharp,
  },
  "sharp-duotone": {
    "light": GridRound4IconLightSharpDuotone,
    "regular": GridRound4IconRegularSharpDuotone,
    "solid": GridRound4IconSolidSharpDuotone,
    "thin": GridRound4IconThinSharpDuotone,
  },
};

export const GridRound4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
