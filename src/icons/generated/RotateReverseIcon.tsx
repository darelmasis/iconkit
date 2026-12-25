import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RotateReverseIconLight as RotateReverseIconLightClassic, RotateReverseIconRegular as RotateReverseIconRegularClassic, RotateReverseIconSolid as RotateReverseIconSolidClassic, RotateReverseIconThin as RotateReverseIconThinClassic } from "../static/classic/r.js";
import { RotateReverseIconDefault as RotateReverseIconDefaultDuotone, RotateReverseIconLight as RotateReverseIconLightDuotone, RotateReverseIconRegular as RotateReverseIconRegularDuotone, RotateReverseIconThin as RotateReverseIconThinDuotone } from "../static/duotone/r.js";
import { RotateReverseIconLight as RotateReverseIconLightSharp, RotateReverseIconRegular as RotateReverseIconRegularSharp, RotateReverseIconSolid as RotateReverseIconSolidSharp, RotateReverseIconThin as RotateReverseIconThinSharp } from "../static/sharp/r.js";
import { RotateReverseIconLight as RotateReverseIconLightSharpDuotone, RotateReverseIconRegular as RotateReverseIconRegularSharpDuotone, RotateReverseIconSolid as RotateReverseIconSolidSharpDuotone, RotateReverseIconThin as RotateReverseIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RotateReverseIconLightClassic,
    "regular": RotateReverseIconRegularClassic,
    "solid": RotateReverseIconSolidClassic,
    "thin": RotateReverseIconThinClassic,
  },
  "duotone": {
    "default": RotateReverseIconDefaultDuotone,
    "light": RotateReverseIconLightDuotone,
    "regular": RotateReverseIconRegularDuotone,
    "thin": RotateReverseIconThinDuotone,
  },
  "sharp": {
    "light": RotateReverseIconLightSharp,
    "regular": RotateReverseIconRegularSharp,
    "solid": RotateReverseIconSolidSharp,
    "thin": RotateReverseIconThinSharp,
  },
  "sharp-duotone": {
    "light": RotateReverseIconLightSharpDuotone,
    "regular": RotateReverseIconRegularSharpDuotone,
    "solid": RotateReverseIconSolidSharpDuotone,
    "thin": RotateReverseIconThinSharpDuotone,
  },
};

export const RotateReverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
