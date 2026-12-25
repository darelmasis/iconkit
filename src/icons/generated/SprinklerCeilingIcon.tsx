import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SprinklerCeilingIconLight as SprinklerCeilingIconLightClassic, SprinklerCeilingIconRegular as SprinklerCeilingIconRegularClassic, SprinklerCeilingIconSolid as SprinklerCeilingIconSolidClassic, SprinklerCeilingIconThin as SprinklerCeilingIconThinClassic } from "../static/classic/s.js";
import { SprinklerCeilingIconDefault as SprinklerCeilingIconDefaultDuotone, SprinklerCeilingIconLight as SprinklerCeilingIconLightDuotone, SprinklerCeilingIconRegular as SprinklerCeilingIconRegularDuotone, SprinklerCeilingIconThin as SprinklerCeilingIconThinDuotone } from "../static/duotone/s.js";
import { SprinklerCeilingIconLight as SprinklerCeilingIconLightSharp, SprinklerCeilingIconRegular as SprinklerCeilingIconRegularSharp, SprinklerCeilingIconSolid as SprinklerCeilingIconSolidSharp, SprinklerCeilingIconThin as SprinklerCeilingIconThinSharp } from "../static/sharp/s.js";
import { SprinklerCeilingIconLight as SprinklerCeilingIconLightSharpDuotone, SprinklerCeilingIconRegular as SprinklerCeilingIconRegularSharpDuotone, SprinklerCeilingIconSolid as SprinklerCeilingIconSolidSharpDuotone, SprinklerCeilingIconThin as SprinklerCeilingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SprinklerCeilingIconLightClassic,
    "regular": SprinklerCeilingIconRegularClassic,
    "solid": SprinklerCeilingIconSolidClassic,
    "thin": SprinklerCeilingIconThinClassic,
  },
  "duotone": {
    "default": SprinklerCeilingIconDefaultDuotone,
    "light": SprinklerCeilingIconLightDuotone,
    "regular": SprinklerCeilingIconRegularDuotone,
    "thin": SprinklerCeilingIconThinDuotone,
  },
  "sharp": {
    "light": SprinklerCeilingIconLightSharp,
    "regular": SprinklerCeilingIconRegularSharp,
    "solid": SprinklerCeilingIconSolidSharp,
    "thin": SprinklerCeilingIconThinSharp,
  },
  "sharp-duotone": {
    "light": SprinklerCeilingIconLightSharpDuotone,
    "regular": SprinklerCeilingIconRegularSharpDuotone,
    "solid": SprinklerCeilingIconSolidSharpDuotone,
    "thin": SprinklerCeilingIconThinSharpDuotone,
  },
};

export const SprinklerCeilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
