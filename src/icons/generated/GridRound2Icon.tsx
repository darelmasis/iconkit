import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridRound2IconLight as GridRound2IconLightClassic, GridRound2IconRegular as GridRound2IconRegularClassic, GridRound2IconSolid as GridRound2IconSolidClassic, GridRound2IconThin as GridRound2IconThinClassic } from "../static/classic/g.js";
import { GridRound2IconDefault as GridRound2IconDefaultDuotone, GridRound2IconLight as GridRound2IconLightDuotone, GridRound2IconRegular as GridRound2IconRegularDuotone, GridRound2IconThin as GridRound2IconThinDuotone } from "../static/duotone/g.js";
import { GridRound2IconLight as GridRound2IconLightSharp, GridRound2IconRegular as GridRound2IconRegularSharp, GridRound2IconSolid as GridRound2IconSolidSharp, GridRound2IconThin as GridRound2IconThinSharp } from "../static/sharp/g.js";
import { GridRound2IconLight as GridRound2IconLightSharpDuotone, GridRound2IconRegular as GridRound2IconRegularSharpDuotone, GridRound2IconSolid as GridRound2IconSolidSharpDuotone, GridRound2IconThin as GridRound2IconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridRound2IconLightClassic,
    "regular": GridRound2IconRegularClassic,
    "solid": GridRound2IconSolidClassic,
    "thin": GridRound2IconThinClassic,
  },
  "duotone": {
    "default": GridRound2IconDefaultDuotone,
    "light": GridRound2IconLightDuotone,
    "regular": GridRound2IconRegularDuotone,
    "thin": GridRound2IconThinDuotone,
  },
  "sharp": {
    "light": GridRound2IconLightSharp,
    "regular": GridRound2IconRegularSharp,
    "solid": GridRound2IconSolidSharp,
    "thin": GridRound2IconThinSharp,
  },
  "sharp-duotone": {
    "light": GridRound2IconLightSharpDuotone,
    "regular": GridRound2IconRegularSharpDuotone,
    "solid": GridRound2IconSolidSharpDuotone,
    "thin": GridRound2IconThinSharpDuotone,
  },
};

export const GridRound2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
