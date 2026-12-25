import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SickleIconLight as SickleIconLightClassic, SickleIconRegular as SickleIconRegularClassic, SickleIconSolid as SickleIconSolidClassic, SickleIconThin as SickleIconThinClassic } from "../static/classic/s.js";
import { SickleIconDefault as SickleIconDefaultDuotone, SickleIconLight as SickleIconLightDuotone, SickleIconRegular as SickleIconRegularDuotone, SickleIconThin as SickleIconThinDuotone } from "../static/duotone/s.js";
import { SickleIconLight as SickleIconLightSharp, SickleIconRegular as SickleIconRegularSharp, SickleIconSolid as SickleIconSolidSharp, SickleIconThin as SickleIconThinSharp } from "../static/sharp/s.js";
import { SickleIconLight as SickleIconLightSharpDuotone, SickleIconRegular as SickleIconRegularSharpDuotone, SickleIconSolid as SickleIconSolidSharpDuotone, SickleIconThin as SickleIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SickleIconLightClassic,
    "regular": SickleIconRegularClassic,
    "solid": SickleIconSolidClassic,
    "thin": SickleIconThinClassic,
  },
  "duotone": {
    "default": SickleIconDefaultDuotone,
    "light": SickleIconLightDuotone,
    "regular": SickleIconRegularDuotone,
    "thin": SickleIconThinDuotone,
  },
  "sharp": {
    "light": SickleIconLightSharp,
    "regular": SickleIconRegularSharp,
    "solid": SickleIconSolidSharp,
    "thin": SickleIconThinSharp,
  },
  "sharp-duotone": {
    "light": SickleIconLightSharpDuotone,
    "regular": SickleIconRegularSharpDuotone,
    "solid": SickleIconSolidSharpDuotone,
    "thin": SickleIconThinSharpDuotone,
  },
};

export const SickleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
