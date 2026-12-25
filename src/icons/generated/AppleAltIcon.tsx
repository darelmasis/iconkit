import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AppleAltIconLight as AppleAltIconLightClassic, AppleAltIconRegular as AppleAltIconRegularClassic, AppleAltIconSolid as AppleAltIconSolidClassic, AppleAltIconThin as AppleAltIconThinClassic } from "../static/classic/a.js";
import { AppleAltIconDefault as AppleAltIconDefaultDuotone, AppleAltIconLight as AppleAltIconLightDuotone, AppleAltIconRegular as AppleAltIconRegularDuotone, AppleAltIconThin as AppleAltIconThinDuotone } from "../static/duotone/a.js";
import { AppleAltIconLight as AppleAltIconLightSharp, AppleAltIconRegular as AppleAltIconRegularSharp, AppleAltIconSolid as AppleAltIconSolidSharp, AppleAltIconThin as AppleAltIconThinSharp } from "../static/sharp/a.js";
import { AppleAltIconLight as AppleAltIconLightSharpDuotone, AppleAltIconRegular as AppleAltIconRegularSharpDuotone, AppleAltIconSolid as AppleAltIconSolidSharpDuotone, AppleAltIconThin as AppleAltIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AppleAltIconSolid as AppleAltIconSolidVellum } from "../static/vellum/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AppleAltIconLightClassic,
    "regular": AppleAltIconRegularClassic,
    "solid": AppleAltIconSolidClassic,
    "thin": AppleAltIconThinClassic,
  },
  "duotone": {
    "default": AppleAltIconDefaultDuotone,
    "light": AppleAltIconLightDuotone,
    "regular": AppleAltIconRegularDuotone,
    "thin": AppleAltIconThinDuotone,
  },
  "sharp": {
    "light": AppleAltIconLightSharp,
    "regular": AppleAltIconRegularSharp,
    "solid": AppleAltIconSolidSharp,
    "thin": AppleAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": AppleAltIconLightSharpDuotone,
    "regular": AppleAltIconRegularSharpDuotone,
    "solid": AppleAltIconSolidSharpDuotone,
    "thin": AppleAltIconThinSharpDuotone,
  },
  "vellum": {
    "solid": AppleAltIconSolidVellum,
  },
};

export const AppleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
