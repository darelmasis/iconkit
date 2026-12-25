import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Grid5IconLight as Grid5IconLightClassic, Grid5IconRegular as Grid5IconRegularClassic, Grid5IconSolid as Grid5IconSolidClassic, Grid5IconThin as Grid5IconThinClassic } from "../static/classic/g.js";
import { Grid5IconDefault as Grid5IconDefaultDuotone, Grid5IconLight as Grid5IconLightDuotone, Grid5IconRegular as Grid5IconRegularDuotone, Grid5IconThin as Grid5IconThinDuotone } from "../static/duotone/g.js";
import { Grid5IconLight as Grid5IconLightSharp, Grid5IconRegular as Grid5IconRegularSharp, Grid5IconSolid as Grid5IconSolidSharp, Grid5IconThin as Grid5IconThinSharp } from "../static/sharp/g.js";
import { Grid5IconLight as Grid5IconLightSharpDuotone, Grid5IconRegular as Grid5IconRegularSharpDuotone, Grid5IconSolid as Grid5IconSolidSharpDuotone, Grid5IconThin as Grid5IconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Grid5IconLightClassic,
    "regular": Grid5IconRegularClassic,
    "solid": Grid5IconSolidClassic,
    "thin": Grid5IconThinClassic,
  },
  "duotone": {
    "default": Grid5IconDefaultDuotone,
    "light": Grid5IconLightDuotone,
    "regular": Grid5IconRegularDuotone,
    "thin": Grid5IconThinDuotone,
  },
  "sharp": {
    "light": Grid5IconLightSharp,
    "regular": Grid5IconRegularSharp,
    "solid": Grid5IconSolidSharp,
    "thin": Grid5IconThinSharp,
  },
  "sharp-duotone": {
    "light": Grid5IconLightSharpDuotone,
    "regular": Grid5IconRegularSharpDuotone,
    "solid": Grid5IconSolidSharpDuotone,
    "thin": Grid5IconThinSharpDuotone,
  },
};

export const Grid5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
