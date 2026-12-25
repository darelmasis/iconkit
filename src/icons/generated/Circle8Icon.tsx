import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Circle8IconLight as Circle8IconLightClassic, Circle8IconRegular as Circle8IconRegularClassic, Circle8IconSolid as Circle8IconSolidClassic, Circle8IconThin as Circle8IconThinClassic } from "../static/classic/c.js";
import { Circle8IconDefault as Circle8IconDefaultDuotone, Circle8IconLight as Circle8IconLightDuotone, Circle8IconRegular as Circle8IconRegularDuotone, Circle8IconThin as Circle8IconThinDuotone } from "../static/duotone/c.js";
import { Circle8IconLight as Circle8IconLightSharp, Circle8IconRegular as Circle8IconRegularSharp, Circle8IconSolid as Circle8IconSolidSharp, Circle8IconThin as Circle8IconThinSharp } from "../static/sharp/c.js";
import { Circle8IconLight as Circle8IconLightSharpDuotone, Circle8IconRegular as Circle8IconRegularSharpDuotone, Circle8IconSolid as Circle8IconSolidSharpDuotone, Circle8IconThin as Circle8IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Circle8IconLightClassic,
    "regular": Circle8IconRegularClassic,
    "solid": Circle8IconSolidClassic,
    "thin": Circle8IconThinClassic,
  },
  "duotone": {
    "default": Circle8IconDefaultDuotone,
    "light": Circle8IconLightDuotone,
    "regular": Circle8IconRegularDuotone,
    "thin": Circle8IconThinDuotone,
  },
  "sharp": {
    "light": Circle8IconLightSharp,
    "regular": Circle8IconRegularSharp,
    "solid": Circle8IconSolidSharp,
    "thin": Circle8IconThinSharp,
  },
  "sharp-duotone": {
    "light": Circle8IconLightSharpDuotone,
    "regular": Circle8IconRegularSharpDuotone,
    "solid": Circle8IconSolidSharpDuotone,
    "thin": Circle8IconThinSharpDuotone,
  },
};

export const Circle8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
