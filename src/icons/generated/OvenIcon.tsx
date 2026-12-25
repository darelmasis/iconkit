import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OvenIconLight as OvenIconLightClassic, OvenIconRegular as OvenIconRegularClassic, OvenIconSolid as OvenIconSolidClassic, OvenIconThin as OvenIconThinClassic } from "../static/classic/o.js";
import { OvenIconDefault as OvenIconDefaultDuotone, OvenIconLight as OvenIconLightDuotone, OvenIconRegular as OvenIconRegularDuotone, OvenIconThin as OvenIconThinDuotone } from "../static/duotone/o.js";
import { OvenIconLight as OvenIconLightSharp, OvenIconRegular as OvenIconRegularSharp, OvenIconSolid as OvenIconSolidSharp, OvenIconThin as OvenIconThinSharp } from "../static/sharp/o.js";
import { OvenIconLight as OvenIconLightSharpDuotone, OvenIconRegular as OvenIconRegularSharpDuotone, OvenIconSolid as OvenIconSolidSharpDuotone, OvenIconThin as OvenIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OvenIconLightClassic,
    "regular": OvenIconRegularClassic,
    "solid": OvenIconSolidClassic,
    "thin": OvenIconThinClassic,
  },
  "duotone": {
    "default": OvenIconDefaultDuotone,
    "light": OvenIconLightDuotone,
    "regular": OvenIconRegularDuotone,
    "thin": OvenIconThinDuotone,
  },
  "sharp": {
    "light": OvenIconLightSharp,
    "regular": OvenIconRegularSharp,
    "solid": OvenIconSolidSharp,
    "thin": OvenIconThinSharp,
  },
  "sharp-duotone": {
    "light": OvenIconLightSharpDuotone,
    "regular": OvenIconRegularSharpDuotone,
    "solid": OvenIconSolidSharpDuotone,
    "thin": OvenIconThinSharpDuotone,
  },
};

export const OvenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
