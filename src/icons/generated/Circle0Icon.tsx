import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle0IconLight as Circle0IconLightClassic, Circle0IconRegular as Circle0IconRegularClassic, Circle0IconSolid as Circle0IconSolidClassic, Circle0IconThin as Circle0IconThinClassic } from "../static/classic/c.js";
import { Circle0IconDefault as Circle0IconDefaultDuotone, Circle0IconLight as Circle0IconLightDuotone, Circle0IconRegular as Circle0IconRegularDuotone, Circle0IconThin as Circle0IconThinDuotone } from "../static/duotone/c.js";
import { Circle0IconLight as Circle0IconLightSharp, Circle0IconRegular as Circle0IconRegularSharp, Circle0IconSolid as Circle0IconSolidSharp, Circle0IconThin as Circle0IconThinSharp } from "../static/sharp/c.js";
import { Circle0IconLight as Circle0IconLightSharpDuotone, Circle0IconRegular as Circle0IconRegularSharpDuotone, Circle0IconSolid as Circle0IconSolidSharpDuotone, Circle0IconThin as Circle0IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle0IconLightClassic,
    "regular": Circle0IconRegularClassic,
    "solid": Circle0IconSolidClassic,
    "thin": Circle0IconThinClassic,
  },
  "duotone": {
    "default": Circle0IconDefaultDuotone,
    "light": Circle0IconLightDuotone,
    "regular": Circle0IconRegularDuotone,
    "thin": Circle0IconThinDuotone,
  },
  "sharp": {
    "light": Circle0IconLightSharp,
    "regular": Circle0IconRegularSharp,
    "solid": Circle0IconSolidSharp,
    "thin": Circle0IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle0IconLightSharpDuotone,
    "regular": Circle0IconRegularSharpDuotone,
    "solid": Circle0IconSolidSharpDuotone,
    "thin": Circle0IconThinSharpDuotone,
  },
};

export const Circle0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
