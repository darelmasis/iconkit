import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Grid2IconLight as Grid2IconLightClassic, Grid2IconRegular as Grid2IconRegularClassic, Grid2IconSolid as Grid2IconSolidClassic, Grid2IconThin as Grid2IconThinClassic } from "../static/classic/g.js";
import { Grid2IconDefault as Grid2IconDefaultDuotone, Grid2IconLight as Grid2IconLightDuotone, Grid2IconRegular as Grid2IconRegularDuotone, Grid2IconThin as Grid2IconThinDuotone } from "../static/duotone/g.js";
import { Grid2IconLight as Grid2IconLightSharp, Grid2IconRegular as Grid2IconRegularSharp, Grid2IconSolid as Grid2IconSolidSharp, Grid2IconThin as Grid2IconThinSharp } from "../static/sharp/g.js";
import { Grid2IconLight as Grid2IconLightSharpDuotone, Grid2IconRegular as Grid2IconRegularSharpDuotone, Grid2IconSolid as Grid2IconSolidSharpDuotone, Grid2IconThin as Grid2IconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { Grid2IconDuoSemibold as Grid2IconDuoSemiboldUtility, Grid2IconFillSemibold as Grid2IconFillSemiboldUtility, Grid2IconSemibold as Grid2IconSemiboldUtility } from "../static/utility/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Grid2IconLightClassic,
    "regular": Grid2IconRegularClassic,
    "solid": Grid2IconSolidClassic,
    "thin": Grid2IconThinClassic,
  },
  "duotone": {
    "default": Grid2IconDefaultDuotone,
    "light": Grid2IconLightDuotone,
    "regular": Grid2IconRegularDuotone,
    "thin": Grid2IconThinDuotone,
  },
  "sharp": {
    "light": Grid2IconLightSharp,
    "regular": Grid2IconRegularSharp,
    "solid": Grid2IconSolidSharp,
    "thin": Grid2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Grid2IconLightSharpDuotone,
    "regular": Grid2IconRegularSharpDuotone,
    "solid": Grid2IconSolidSharpDuotone,
    "thin": Grid2IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": Grid2IconDuoSemiboldUtility,
    "fill-semibold": Grid2IconFillSemiboldUtility,
    "semibold": Grid2IconSemiboldUtility,
  },
};

export const Grid2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
