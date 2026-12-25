import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclesOverlap3IconLight as CirclesOverlap3IconLightClassic, CirclesOverlap3IconRegular as CirclesOverlap3IconRegularClassic, CirclesOverlap3IconSolid as CirclesOverlap3IconSolidClassic, CirclesOverlap3IconThin as CirclesOverlap3IconThinClassic } from "../static/classic/c.js";
import { CirclesOverlap3IconDefault as CirclesOverlap3IconDefaultDuotone, CirclesOverlap3IconLight as CirclesOverlap3IconLightDuotone, CirclesOverlap3IconRegular as CirclesOverlap3IconRegularDuotone, CirclesOverlap3IconThin as CirclesOverlap3IconThinDuotone } from "../static/duotone/c.js";
import { CirclesOverlap3IconLight as CirclesOverlap3IconLightSharp, CirclesOverlap3IconRegular as CirclesOverlap3IconRegularSharp, CirclesOverlap3IconSolid as CirclesOverlap3IconSolidSharp, CirclesOverlap3IconThin as CirclesOverlap3IconThinSharp } from "../static/sharp/c.js";
import { CirclesOverlap3IconLight as CirclesOverlap3IconLightSharpDuotone, CirclesOverlap3IconRegular as CirclesOverlap3IconRegularSharpDuotone, CirclesOverlap3IconSolid as CirclesOverlap3IconSolidSharpDuotone, CirclesOverlap3IconThin as CirclesOverlap3IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclesOverlap3IconLightClassic,
    "regular": CirclesOverlap3IconRegularClassic,
    "solid": CirclesOverlap3IconSolidClassic,
    "thin": CirclesOverlap3IconThinClassic,
  },
  "duotone": {
    "default": CirclesOverlap3IconDefaultDuotone,
    "light": CirclesOverlap3IconLightDuotone,
    "regular": CirclesOverlap3IconRegularDuotone,
    "thin": CirclesOverlap3IconThinDuotone,
  },
  "sharp": {
    "light": CirclesOverlap3IconLightSharp,
    "regular": CirclesOverlap3IconRegularSharp,
    "solid": CirclesOverlap3IconSolidSharp,
    "thin": CirclesOverlap3IconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclesOverlap3IconLightSharpDuotone,
    "regular": CirclesOverlap3IconRegularSharpDuotone,
    "solid": CirclesOverlap3IconSolidSharpDuotone,
    "thin": CirclesOverlap3IconThinSharpDuotone,
  },
};

export const CirclesOverlap3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
