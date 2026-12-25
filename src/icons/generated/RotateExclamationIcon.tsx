import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RotateExclamationIconLight as RotateExclamationIconLightClassic, RotateExclamationIconRegular as RotateExclamationIconRegularClassic, RotateExclamationIconSolid as RotateExclamationIconSolidClassic, RotateExclamationIconThin as RotateExclamationIconThinClassic } from "../static/classic/r.js";
import { RotateExclamationIconDefault as RotateExclamationIconDefaultDuotone, RotateExclamationIconLight as RotateExclamationIconLightDuotone, RotateExclamationIconRegular as RotateExclamationIconRegularDuotone, RotateExclamationIconThin as RotateExclamationIconThinDuotone } from "../static/duotone/r.js";
import { RotateExclamationIconLight as RotateExclamationIconLightSharp, RotateExclamationIconRegular as RotateExclamationIconRegularSharp, RotateExclamationIconSolid as RotateExclamationIconSolidSharp, RotateExclamationIconThin as RotateExclamationIconThinSharp } from "../static/sharp/r.js";
import { RotateExclamationIconLight as RotateExclamationIconLightSharpDuotone, RotateExclamationIconRegular as RotateExclamationIconRegularSharpDuotone, RotateExclamationIconSolid as RotateExclamationIconSolidSharpDuotone, RotateExclamationIconThin as RotateExclamationIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RotateExclamationIconLightClassic,
    "regular": RotateExclamationIconRegularClassic,
    "solid": RotateExclamationIconSolidClassic,
    "thin": RotateExclamationIconThinClassic,
  },
  "duotone": {
    "default": RotateExclamationIconDefaultDuotone,
    "light": RotateExclamationIconLightDuotone,
    "regular": RotateExclamationIconRegularDuotone,
    "thin": RotateExclamationIconThinDuotone,
  },
  "sharp": {
    "light": RotateExclamationIconLightSharp,
    "regular": RotateExclamationIconRegularSharp,
    "solid": RotateExclamationIconSolidSharp,
    "thin": RotateExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": RotateExclamationIconLightSharpDuotone,
    "regular": RotateExclamationIconRegularSharpDuotone,
    "solid": RotateExclamationIconSolidSharpDuotone,
    "thin": RotateExclamationIconThinSharpDuotone,
  },
};

export const RotateExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
