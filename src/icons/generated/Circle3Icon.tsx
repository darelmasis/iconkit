import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle3IconLight as Circle3IconLightClassic, Circle3IconRegular as Circle3IconRegularClassic, Circle3IconSolid as Circle3IconSolidClassic, Circle3IconThin as Circle3IconThinClassic } from "../static/classic/c.js";
import { Circle3IconDefault as Circle3IconDefaultDuotone, Circle3IconLight as Circle3IconLightDuotone, Circle3IconRegular as Circle3IconRegularDuotone, Circle3IconThin as Circle3IconThinDuotone } from "../static/duotone/c.js";
import { Circle3IconLight as Circle3IconLightSharp, Circle3IconRegular as Circle3IconRegularSharp, Circle3IconSolid as Circle3IconSolidSharp, Circle3IconThin as Circle3IconThinSharp } from "../static/sharp/c.js";
import { Circle3IconLight as Circle3IconLightSharpDuotone, Circle3IconRegular as Circle3IconRegularSharpDuotone, Circle3IconSolid as Circle3IconSolidSharpDuotone, Circle3IconThin as Circle3IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle3IconLightClassic,
    "regular": Circle3IconRegularClassic,
    "solid": Circle3IconSolidClassic,
    "thin": Circle3IconThinClassic,
  },
  "duotone": {
    "default": Circle3IconDefaultDuotone,
    "light": Circle3IconLightDuotone,
    "regular": Circle3IconRegularDuotone,
    "thin": Circle3IconThinDuotone,
  },
  "sharp": {
    "light": Circle3IconLightSharp,
    "regular": Circle3IconRegularSharp,
    "solid": Circle3IconSolidSharp,
    "thin": Circle3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle3IconLightSharpDuotone,
    "regular": Circle3IconRegularSharpDuotone,
    "solid": Circle3IconSolidSharpDuotone,
    "thin": Circle3IconThinSharpDuotone,
  },
};

export const Circle3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
