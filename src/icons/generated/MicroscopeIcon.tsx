import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicroscopeIconLight as MicroscopeIconLightClassic, MicroscopeIconRegular as MicroscopeIconRegularClassic, MicroscopeIconSolid as MicroscopeIconSolidClassic, MicroscopeIconThin as MicroscopeIconThinClassic } from "../static/classic/m.js";
import { MicroscopeIconDefault as MicroscopeIconDefaultDuotone, MicroscopeIconLight as MicroscopeIconLightDuotone, MicroscopeIconRegular as MicroscopeIconRegularDuotone, MicroscopeIconThin as MicroscopeIconThinDuotone } from "../static/duotone/m.js";
import { MicroscopeIconLight as MicroscopeIconLightSharp, MicroscopeIconRegular as MicroscopeIconRegularSharp, MicroscopeIconSolid as MicroscopeIconSolidSharp, MicroscopeIconThin as MicroscopeIconThinSharp } from "../static/sharp/m.js";
import { MicroscopeIconLight as MicroscopeIconLightSharpDuotone, MicroscopeIconRegular as MicroscopeIconRegularSharpDuotone, MicroscopeIconSolid as MicroscopeIconSolidSharpDuotone, MicroscopeIconThin as MicroscopeIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicroscopeIconLightClassic,
    "regular": MicroscopeIconRegularClassic,
    "solid": MicroscopeIconSolidClassic,
    "thin": MicroscopeIconThinClassic,
  },
  "duotone": {
    "default": MicroscopeIconDefaultDuotone,
    "light": MicroscopeIconLightDuotone,
    "regular": MicroscopeIconRegularDuotone,
    "thin": MicroscopeIconThinDuotone,
  },
  "sharp": {
    "light": MicroscopeIconLightSharp,
    "regular": MicroscopeIconRegularSharp,
    "solid": MicroscopeIconSolidSharp,
    "thin": MicroscopeIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicroscopeIconLightSharpDuotone,
    "regular": MicroscopeIconRegularSharpDuotone,
    "solid": MicroscopeIconSolidSharpDuotone,
    "thin": MicroscopeIconThinSharpDuotone,
  },
};

export const MicroscopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
