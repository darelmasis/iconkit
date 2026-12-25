import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RotateIconLight as RotateIconLightClassic, RotateIconRegular as RotateIconRegularClassic, RotateIconSolid as RotateIconSolidClassic, RotateIconThin as RotateIconThinClassic } from "../static/classic/r.js";
import { RotateIconDefault as RotateIconDefaultDuotone, RotateIconLight as RotateIconLightDuotone, RotateIconRegular as RotateIconRegularDuotone, RotateIconThin as RotateIconThinDuotone } from "../static/duotone/r.js";
import { RotateIconLight as RotateIconLightSharp, RotateIconRegular as RotateIconRegularSharp, RotateIconSolid as RotateIconSolidSharp, RotateIconThin as RotateIconThinSharp } from "../static/sharp/r.js";
import { RotateIconLight as RotateIconLightSharpDuotone, RotateIconRegular as RotateIconRegularSharpDuotone, RotateIconSolid as RotateIconSolidSharpDuotone, RotateIconThin as RotateIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RotateIconLightClassic,
    "regular": RotateIconRegularClassic,
    "solid": RotateIconSolidClassic,
    "thin": RotateIconThinClassic,
  },
  "duotone": {
    "default": RotateIconDefaultDuotone,
    "light": RotateIconLightDuotone,
    "regular": RotateIconRegularDuotone,
    "thin": RotateIconThinDuotone,
  },
  "sharp": {
    "light": RotateIconLightSharp,
    "regular": RotateIconRegularSharp,
    "solid": RotateIconSolidSharp,
    "thin": RotateIconThinSharp,
  },
  "sharp-duotone": {
    "light": RotateIconLightSharpDuotone,
    "regular": RotateIconRegularSharpDuotone,
    "solid": RotateIconSolidSharpDuotone,
    "thin": RotateIconThinSharpDuotone,
  },
};

export const RotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
