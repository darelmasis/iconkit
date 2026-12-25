import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle2IconLight as Circle2IconLightClassic, Circle2IconRegular as Circle2IconRegularClassic, Circle2IconSolid as Circle2IconSolidClassic, Circle2IconThin as Circle2IconThinClassic } from "../static/classic/c.js";
import { Circle2IconDefault as Circle2IconDefaultDuotone, Circle2IconLight as Circle2IconLightDuotone, Circle2IconRegular as Circle2IconRegularDuotone, Circle2IconThin as Circle2IconThinDuotone } from "../static/duotone/c.js";
import { Circle2IconLight as Circle2IconLightSharp, Circle2IconRegular as Circle2IconRegularSharp, Circle2IconSolid as Circle2IconSolidSharp, Circle2IconThin as Circle2IconThinSharp } from "../static/sharp/c.js";
import { Circle2IconLight as Circle2IconLightSharpDuotone, Circle2IconRegular as Circle2IconRegularSharpDuotone, Circle2IconSolid as Circle2IconSolidSharpDuotone, Circle2IconThin as Circle2IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle2IconLightClassic,
    "regular": Circle2IconRegularClassic,
    "solid": Circle2IconSolidClassic,
    "thin": Circle2IconThinClassic,
  },
  "duotone": {
    "default": Circle2IconDefaultDuotone,
    "light": Circle2IconLightDuotone,
    "regular": Circle2IconRegularDuotone,
    "thin": Circle2IconThinDuotone,
  },
  "sharp": {
    "light": Circle2IconLightSharp,
    "regular": Circle2IconRegularSharp,
    "solid": Circle2IconSolidSharp,
    "thin": Circle2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle2IconLightSharpDuotone,
    "regular": Circle2IconRegularSharpDuotone,
    "solid": Circle2IconSolidSharpDuotone,
    "thin": Circle2IconThinSharpDuotone,
  },
};

export const Circle2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
