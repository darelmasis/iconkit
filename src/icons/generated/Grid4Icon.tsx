import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Grid4IconLight as Grid4IconLightClassic, Grid4IconRegular as Grid4IconRegularClassic, Grid4IconSolid as Grid4IconSolidClassic, Grid4IconThin as Grid4IconThinClassic } from "../static/classic/g.js";
import { Grid4IconDefault as Grid4IconDefaultDuotone, Grid4IconLight as Grid4IconLightDuotone, Grid4IconRegular as Grid4IconRegularDuotone, Grid4IconThin as Grid4IconThinDuotone } from "../static/duotone/g.js";
import { Grid4IconLight as Grid4IconLightSharp, Grid4IconRegular as Grid4IconRegularSharp, Grid4IconSolid as Grid4IconSolidSharp, Grid4IconThin as Grid4IconThinSharp } from "../static/sharp/g.js";
import { Grid4IconLight as Grid4IconLightSharpDuotone, Grid4IconRegular as Grid4IconRegularSharpDuotone, Grid4IconSolid as Grid4IconSolidSharpDuotone, Grid4IconThin as Grid4IconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Grid4IconLightClassic,
    "regular": Grid4IconRegularClassic,
    "solid": Grid4IconSolidClassic,
    "thin": Grid4IconThinClassic,
  },
  "duotone": {
    "default": Grid4IconDefaultDuotone,
    "light": Grid4IconLightDuotone,
    "regular": Grid4IconRegularDuotone,
    "thin": Grid4IconThinDuotone,
  },
  "sharp": {
    "light": Grid4IconLightSharp,
    "regular": Grid4IconRegularSharp,
    "solid": Grid4IconSolidSharp,
    "thin": Grid4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Grid4IconLightSharpDuotone,
    "regular": Grid4IconRegularSharpDuotone,
    "solid": Grid4IconSolidSharpDuotone,
    "thin": Grid4IconThinSharpDuotone,
  },
};

export const Grid4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
