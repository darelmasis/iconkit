import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle4IconLight as Circle4IconLightClassic, Circle4IconRegular as Circle4IconRegularClassic, Circle4IconSolid as Circle4IconSolidClassic, Circle4IconThin as Circle4IconThinClassic } from "../static/classic/c.js";
import { Circle4IconDefault as Circle4IconDefaultDuotone, Circle4IconLight as Circle4IconLightDuotone, Circle4IconRegular as Circle4IconRegularDuotone, Circle4IconThin as Circle4IconThinDuotone } from "../static/duotone/c.js";
import { Circle4IconLight as Circle4IconLightSharp, Circle4IconRegular as Circle4IconRegularSharp, Circle4IconSolid as Circle4IconSolidSharp, Circle4IconThin as Circle4IconThinSharp } from "../static/sharp/c.js";
import { Circle4IconLight as Circle4IconLightSharpDuotone, Circle4IconRegular as Circle4IconRegularSharpDuotone, Circle4IconSolid as Circle4IconSolidSharpDuotone, Circle4IconThin as Circle4IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle4IconLightClassic,
    "regular": Circle4IconRegularClassic,
    "solid": Circle4IconSolidClassic,
    "thin": Circle4IconThinClassic,
  },
  "duotone": {
    "default": Circle4IconDefaultDuotone,
    "light": Circle4IconLightDuotone,
    "regular": Circle4IconRegularDuotone,
    "thin": Circle4IconThinDuotone,
  },
  "sharp": {
    "light": Circle4IconLightSharp,
    "regular": Circle4IconRegularSharp,
    "solid": Circle4IconSolidSharp,
    "thin": Circle4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle4IconLightSharpDuotone,
    "regular": Circle4IconRegularSharpDuotone,
    "solid": Circle4IconSolidSharpDuotone,
    "thin": Circle4IconThinSharpDuotone,
  },
};

export const Circle4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
