import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SprayCanIconLight as SprayCanIconLightClassic, SprayCanIconRegular as SprayCanIconRegularClassic, SprayCanIconSolid as SprayCanIconSolidClassic, SprayCanIconThin as SprayCanIconThinClassic } from "../static/classic/s.js";
import { SprayCanIconDefault as SprayCanIconDefaultDuotone, SprayCanIconLight as SprayCanIconLightDuotone, SprayCanIconRegular as SprayCanIconRegularDuotone, SprayCanIconThin as SprayCanIconThinDuotone } from "../static/duotone/s.js";
import { SprayCanIconLight as SprayCanIconLightSharp, SprayCanIconRegular as SprayCanIconRegularSharp, SprayCanIconSolid as SprayCanIconSolidSharp, SprayCanIconThin as SprayCanIconThinSharp } from "../static/sharp/s.js";
import { SprayCanIconLight as SprayCanIconLightSharpDuotone, SprayCanIconRegular as SprayCanIconRegularSharpDuotone, SprayCanIconSolid as SprayCanIconSolidSharpDuotone, SprayCanIconThin as SprayCanIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SprayCanIconLightClassic,
    "regular": SprayCanIconRegularClassic,
    "solid": SprayCanIconSolidClassic,
    "thin": SprayCanIconThinClassic,
  },
  "duotone": {
    "default": SprayCanIconDefaultDuotone,
    "light": SprayCanIconLightDuotone,
    "regular": SprayCanIconRegularDuotone,
    "thin": SprayCanIconThinDuotone,
  },
  "sharp": {
    "light": SprayCanIconLightSharp,
    "regular": SprayCanIconRegularSharp,
    "solid": SprayCanIconSolidSharp,
    "thin": SprayCanIconThinSharp,
  },
  "sharp-duotone": {
    "light": SprayCanIconLightSharpDuotone,
    "regular": SprayCanIconRegularSharpDuotone,
    "solid": SprayCanIconSolidSharpDuotone,
    "thin": SprayCanIconThinSharpDuotone,
  },
};

export const SprayCanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
