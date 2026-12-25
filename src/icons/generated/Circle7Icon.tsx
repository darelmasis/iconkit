import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle7IconLight as Circle7IconLightClassic, Circle7IconRegular as Circle7IconRegularClassic, Circle7IconSolid as Circle7IconSolidClassic, Circle7IconThin as Circle7IconThinClassic } from "../static/classic/c.js";
import { Circle7IconDefault as Circle7IconDefaultDuotone, Circle7IconLight as Circle7IconLightDuotone, Circle7IconRegular as Circle7IconRegularDuotone, Circle7IconThin as Circle7IconThinDuotone } from "../static/duotone/c.js";
import { Circle7IconLight as Circle7IconLightSharp, Circle7IconRegular as Circle7IconRegularSharp, Circle7IconSolid as Circle7IconSolidSharp, Circle7IconThin as Circle7IconThinSharp } from "../static/sharp/c.js";
import { Circle7IconLight as Circle7IconLightSharpDuotone, Circle7IconRegular as Circle7IconRegularSharpDuotone, Circle7IconSolid as Circle7IconSolidSharpDuotone, Circle7IconThin as Circle7IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle7IconLightClassic,
    "regular": Circle7IconRegularClassic,
    "solid": Circle7IconSolidClassic,
    "thin": Circle7IconThinClassic,
  },
  "duotone": {
    "default": Circle7IconDefaultDuotone,
    "light": Circle7IconLightDuotone,
    "regular": Circle7IconRegularDuotone,
    "thin": Circle7IconThinDuotone,
  },
  "sharp": {
    "light": Circle7IconLightSharp,
    "regular": Circle7IconRegularSharp,
    "solid": Circle7IconSolidSharp,
    "thin": Circle7IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle7IconLightSharpDuotone,
    "regular": Circle7IconRegularSharpDuotone,
    "solid": Circle7IconSolidSharpDuotone,
    "thin": Circle7IconThinSharpDuotone,
  },
};

export const Circle7Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
