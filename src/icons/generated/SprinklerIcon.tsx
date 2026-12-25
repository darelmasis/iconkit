import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SprinklerIconLight as SprinklerIconLightClassic, SprinklerIconRegular as SprinklerIconRegularClassic, SprinklerIconSolid as SprinklerIconSolidClassic, SprinklerIconThin as SprinklerIconThinClassic } from "../static/classic/s.js";
import { SprinklerIconDefault as SprinklerIconDefaultDuotone, SprinklerIconLight as SprinklerIconLightDuotone, SprinklerIconRegular as SprinklerIconRegularDuotone, SprinklerIconThin as SprinklerIconThinDuotone } from "../static/duotone/s.js";
import { SprinklerIconLight as SprinklerIconLightSharp, SprinklerIconRegular as SprinklerIconRegularSharp, SprinklerIconSolid as SprinklerIconSolidSharp, SprinklerIconThin as SprinklerIconThinSharp } from "../static/sharp/s.js";
import { SprinklerIconLight as SprinklerIconLightSharpDuotone, SprinklerIconRegular as SprinklerIconRegularSharpDuotone, SprinklerIconSolid as SprinklerIconSolidSharpDuotone, SprinklerIconThin as SprinklerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SprinklerIconLightClassic,
    "regular": SprinklerIconRegularClassic,
    "solid": SprinklerIconSolidClassic,
    "thin": SprinklerIconThinClassic,
  },
  "duotone": {
    "default": SprinklerIconDefaultDuotone,
    "light": SprinklerIconLightDuotone,
    "regular": SprinklerIconRegularDuotone,
    "thin": SprinklerIconThinDuotone,
  },
  "sharp": {
    "light": SprinklerIconLightSharp,
    "regular": SprinklerIconRegularSharp,
    "solid": SprinklerIconSolidSharp,
    "thin": SprinklerIconThinSharp,
  },
  "sharp-duotone": {
    "light": SprinklerIconLightSharpDuotone,
    "regular": SprinklerIconRegularSharpDuotone,
    "solid": SprinklerIconSolidSharpDuotone,
    "thin": SprinklerIconThinSharpDuotone,
  },
};

export const SprinklerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
