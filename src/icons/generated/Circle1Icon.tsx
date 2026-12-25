import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle1IconLight as Circle1IconLightClassic, Circle1IconRegular as Circle1IconRegularClassic, Circle1IconSolid as Circle1IconSolidClassic, Circle1IconThin as Circle1IconThinClassic } from "../static/classic/c.js";
import { Circle1IconDefault as Circle1IconDefaultDuotone, Circle1IconLight as Circle1IconLightDuotone, Circle1IconRegular as Circle1IconRegularDuotone, Circle1IconThin as Circle1IconThinDuotone } from "../static/duotone/c.js";
import { Circle1IconLight as Circle1IconLightSharp, Circle1IconRegular as Circle1IconRegularSharp, Circle1IconSolid as Circle1IconSolidSharp, Circle1IconThin as Circle1IconThinSharp } from "../static/sharp/c.js";
import { Circle1IconLight as Circle1IconLightSharpDuotone, Circle1IconRegular as Circle1IconRegularSharpDuotone, Circle1IconSolid as Circle1IconSolidSharpDuotone, Circle1IconThin as Circle1IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle1IconLightClassic,
    "regular": Circle1IconRegularClassic,
    "solid": Circle1IconSolidClassic,
    "thin": Circle1IconThinClassic,
  },
  "duotone": {
    "default": Circle1IconDefaultDuotone,
    "light": Circle1IconLightDuotone,
    "regular": Circle1IconRegularDuotone,
    "thin": Circle1IconThinDuotone,
  },
  "sharp": {
    "light": Circle1IconLightSharp,
    "regular": Circle1IconRegularSharp,
    "solid": Circle1IconSolidSharp,
    "thin": Circle1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle1IconLightSharpDuotone,
    "regular": Circle1IconRegularSharpDuotone,
    "solid": Circle1IconSolidSharpDuotone,
    "thin": Circle1IconThinSharpDuotone,
  },
};

export const Circle1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
