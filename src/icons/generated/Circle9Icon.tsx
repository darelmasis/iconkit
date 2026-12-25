import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle9IconLight as Circle9IconLightClassic, Circle9IconRegular as Circle9IconRegularClassic, Circle9IconSolid as Circle9IconSolidClassic, Circle9IconThin as Circle9IconThinClassic } from "../static/classic/c.js";
import { Circle9IconDefault as Circle9IconDefaultDuotone, Circle9IconLight as Circle9IconLightDuotone, Circle9IconRegular as Circle9IconRegularDuotone, Circle9IconThin as Circle9IconThinDuotone } from "../static/duotone/c.js";
import { Circle9IconLight as Circle9IconLightSharp, Circle9IconRegular as Circle9IconRegularSharp, Circle9IconSolid as Circle9IconSolidSharp, Circle9IconThin as Circle9IconThinSharp } from "../static/sharp/c.js";
import { Circle9IconLight as Circle9IconLightSharpDuotone, Circle9IconRegular as Circle9IconRegularSharpDuotone, Circle9IconSolid as Circle9IconSolidSharpDuotone, Circle9IconThin as Circle9IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle9IconLightClassic,
    "regular": Circle9IconRegularClassic,
    "solid": Circle9IconSolidClassic,
    "thin": Circle9IconThinClassic,
  },
  "duotone": {
    "default": Circle9IconDefaultDuotone,
    "light": Circle9IconLightDuotone,
    "regular": Circle9IconRegularDuotone,
    "thin": Circle9IconThinDuotone,
  },
  "sharp": {
    "light": Circle9IconLightSharp,
    "regular": Circle9IconRegularSharp,
    "solid": Circle9IconSolidSharp,
    "thin": Circle9IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle9IconLightSharpDuotone,
    "regular": Circle9IconRegularSharpDuotone,
    "solid": Circle9IconSolidSharpDuotone,
    "thin": Circle9IconThinSharpDuotone,
  },
};

export const Circle9Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
