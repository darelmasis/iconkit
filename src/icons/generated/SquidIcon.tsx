import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquidIconLight as SquidIconLightClassic, SquidIconRegular as SquidIconRegularClassic, SquidIconSolid as SquidIconSolidClassic, SquidIconThin as SquidIconThinClassic } from "../static/classic/s.js";
import { SquidIconDefault as SquidIconDefaultDuotone, SquidIconLight as SquidIconLightDuotone, SquidIconRegular as SquidIconRegularDuotone, SquidIconThin as SquidIconThinDuotone } from "../static/duotone/s.js";
import { SquidIconLight as SquidIconLightSharp, SquidIconRegular as SquidIconRegularSharp, SquidIconSolid as SquidIconSolidSharp, SquidIconThin as SquidIconThinSharp } from "../static/sharp/s.js";
import { SquidIconLight as SquidIconLightSharpDuotone, SquidIconRegular as SquidIconRegularSharpDuotone, SquidIconSolid as SquidIconSolidSharpDuotone, SquidIconThin as SquidIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquidIconLightClassic,
    "regular": SquidIconRegularClassic,
    "solid": SquidIconSolidClassic,
    "thin": SquidIconThinClassic,
  },
  "duotone": {
    "default": SquidIconDefaultDuotone,
    "light": SquidIconLightDuotone,
    "regular": SquidIconRegularDuotone,
    "thin": SquidIconThinDuotone,
  },
  "sharp": {
    "light": SquidIconLightSharp,
    "regular": SquidIconRegularSharp,
    "solid": SquidIconSolidSharp,
    "thin": SquidIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquidIconLightSharpDuotone,
    "regular": SquidIconRegularSharpDuotone,
    "solid": SquidIconSolidSharpDuotone,
    "thin": SquidIconThinSharpDuotone,
  },
};

export const SquidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
