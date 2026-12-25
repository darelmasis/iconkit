import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StethoscopeIconLight as StethoscopeIconLightClassic, StethoscopeIconRegular as StethoscopeIconRegularClassic, StethoscopeIconSolid as StethoscopeIconSolidClassic, StethoscopeIconThin as StethoscopeIconThinClassic } from "../static/classic/s.js";
import { StethoscopeIconDefault as StethoscopeIconDefaultDuotone, StethoscopeIconLight as StethoscopeIconLightDuotone, StethoscopeIconRegular as StethoscopeIconRegularDuotone, StethoscopeIconThin as StethoscopeIconThinDuotone } from "../static/duotone/s.js";
import { StethoscopeIconLight as StethoscopeIconLightSharp, StethoscopeIconRegular as StethoscopeIconRegularSharp, StethoscopeIconSolid as StethoscopeIconSolidSharp, StethoscopeIconThin as StethoscopeIconThinSharp } from "../static/sharp/s.js";
import { StethoscopeIconLight as StethoscopeIconLightSharpDuotone, StethoscopeIconRegular as StethoscopeIconRegularSharpDuotone, StethoscopeIconSolid as StethoscopeIconSolidSharpDuotone, StethoscopeIconThin as StethoscopeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StethoscopeIconLightClassic,
    "regular": StethoscopeIconRegularClassic,
    "solid": StethoscopeIconSolidClassic,
    "thin": StethoscopeIconThinClassic,
  },
  "duotone": {
    "default": StethoscopeIconDefaultDuotone,
    "light": StethoscopeIconLightDuotone,
    "regular": StethoscopeIconRegularDuotone,
    "thin": StethoscopeIconThinDuotone,
  },
  "sharp": {
    "light": StethoscopeIconLightSharp,
    "regular": StethoscopeIconRegularSharp,
    "solid": StethoscopeIconSolidSharp,
    "thin": StethoscopeIconThinSharp,
  },
  "sharp-duotone": {
    "light": StethoscopeIconLightSharpDuotone,
    "regular": StethoscopeIconRegularSharpDuotone,
    "solid": StethoscopeIconSolidSharpDuotone,
    "thin": StethoscopeIconThinSharpDuotone,
  },
};

export const StethoscopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
