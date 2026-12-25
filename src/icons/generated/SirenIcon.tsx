import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SirenIconLight as SirenIconLightClassic, SirenIconRegular as SirenIconRegularClassic, SirenIconSolid as SirenIconSolidClassic, SirenIconThin as SirenIconThinClassic } from "../static/classic/s.js";
import { SirenIconDefault as SirenIconDefaultDuotone, SirenIconLight as SirenIconLightDuotone, SirenIconRegular as SirenIconRegularDuotone, SirenIconThin as SirenIconThinDuotone } from "../static/duotone/s.js";
import { SirenIconLight as SirenIconLightSharp, SirenIconRegular as SirenIconRegularSharp, SirenIconSolid as SirenIconSolidSharp, SirenIconThin as SirenIconThinSharp } from "../static/sharp/s.js";
import { SirenIconLight as SirenIconLightSharpDuotone, SirenIconRegular as SirenIconRegularSharpDuotone, SirenIconSolid as SirenIconSolidSharpDuotone, SirenIconThin as SirenIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SirenIconLightClassic,
    "regular": SirenIconRegularClassic,
    "solid": SirenIconSolidClassic,
    "thin": SirenIconThinClassic,
  },
  "duotone": {
    "default": SirenIconDefaultDuotone,
    "light": SirenIconLightDuotone,
    "regular": SirenIconRegularDuotone,
    "thin": SirenIconThinDuotone,
  },
  "sharp": {
    "light": SirenIconLightSharp,
    "regular": SirenIconRegularSharp,
    "solid": SirenIconSolidSharp,
    "thin": SirenIconThinSharp,
  },
  "sharp-duotone": {
    "light": SirenIconLightSharpDuotone,
    "regular": SirenIconRegularSharpDuotone,
    "solid": SirenIconSolidSharpDuotone,
    "thin": SirenIconThinSharpDuotone,
  },
};

export const SirenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
