import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GridRound5IconLight as GridRound5IconLightClassic, GridRound5IconRegular as GridRound5IconRegularClassic, GridRound5IconSolid as GridRound5IconSolidClassic, GridRound5IconThin as GridRound5IconThinClassic } from "../static/classic/g.js";
import { GridRound5IconDefault as GridRound5IconDefaultDuotone, GridRound5IconLight as GridRound5IconLightDuotone, GridRound5IconRegular as GridRound5IconRegularDuotone, GridRound5IconThin as GridRound5IconThinDuotone } from "../static/duotone/g.js";
import { GridRound5IconLight as GridRound5IconLightSharp, GridRound5IconRegular as GridRound5IconRegularSharp, GridRound5IconSolid as GridRound5IconSolidSharp, GridRound5IconThin as GridRound5IconThinSharp } from "../static/sharp/g.js";
import { GridRound5IconLight as GridRound5IconLightSharpDuotone, GridRound5IconRegular as GridRound5IconRegularSharpDuotone, GridRound5IconSolid as GridRound5IconSolidSharpDuotone, GridRound5IconThin as GridRound5IconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GridRound5IconLightClassic,
    "regular": GridRound5IconRegularClassic,
    "solid": GridRound5IconSolidClassic,
    "thin": GridRound5IconThinClassic,
  },
  "duotone": {
    "default": GridRound5IconDefaultDuotone,
    "light": GridRound5IconLightDuotone,
    "regular": GridRound5IconRegularDuotone,
    "thin": GridRound5IconThinDuotone,
  },
  "sharp": {
    "light": GridRound5IconLightSharp,
    "regular": GridRound5IconRegularSharp,
    "solid": GridRound5IconSolidSharp,
    "thin": GridRound5IconThinSharp,
  },
  "sharp-duotone": {
    "light": GridRound5IconLightSharpDuotone,
    "regular": GridRound5IconRegularSharpDuotone,
    "solid": GridRound5IconSolidSharpDuotone,
    "thin": GridRound5IconThinSharpDuotone,
  },
};

export const GridRound5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
