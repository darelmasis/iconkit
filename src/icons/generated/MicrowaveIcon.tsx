import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrowaveIconLight as MicrowaveIconLightClassic, MicrowaveIconRegular as MicrowaveIconRegularClassic, MicrowaveIconSolid as MicrowaveIconSolidClassic, MicrowaveIconThin as MicrowaveIconThinClassic } from "../static/classic/m.js";
import { MicrowaveIconDefault as MicrowaveIconDefaultDuotone, MicrowaveIconLight as MicrowaveIconLightDuotone, MicrowaveIconRegular as MicrowaveIconRegularDuotone, MicrowaveIconThin as MicrowaveIconThinDuotone } from "../static/duotone/m.js";
import { MicrowaveIconLight as MicrowaveIconLightSharp, MicrowaveIconRegular as MicrowaveIconRegularSharp, MicrowaveIconSolid as MicrowaveIconSolidSharp, MicrowaveIconThin as MicrowaveIconThinSharp } from "../static/sharp/m.js";
import { MicrowaveIconLight as MicrowaveIconLightSharpDuotone, MicrowaveIconRegular as MicrowaveIconRegularSharpDuotone, MicrowaveIconSolid as MicrowaveIconSolidSharpDuotone, MicrowaveIconThin as MicrowaveIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrowaveIconLightClassic,
    "regular": MicrowaveIconRegularClassic,
    "solid": MicrowaveIconSolidClassic,
    "thin": MicrowaveIconThinClassic,
  },
  "duotone": {
    "default": MicrowaveIconDefaultDuotone,
    "light": MicrowaveIconLightDuotone,
    "regular": MicrowaveIconRegularDuotone,
    "thin": MicrowaveIconThinDuotone,
  },
  "sharp": {
    "light": MicrowaveIconLightSharp,
    "regular": MicrowaveIconRegularSharp,
    "solid": MicrowaveIconSolidSharp,
    "thin": MicrowaveIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrowaveIconLightSharpDuotone,
    "regular": MicrowaveIconRegularSharpDuotone,
    "solid": MicrowaveIconSolidSharpDuotone,
    "thin": MicrowaveIconThinSharpDuotone,
  },
};

export const MicrowaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
