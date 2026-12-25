import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectSubtractIconLight as ObjectSubtractIconLightClassic, ObjectSubtractIconRegular as ObjectSubtractIconRegularClassic, ObjectSubtractIconSolid as ObjectSubtractIconSolidClassic, ObjectSubtractIconThin as ObjectSubtractIconThinClassic } from "../static/classic/o.js";
import { ObjectSubtractIconDefault as ObjectSubtractIconDefaultDuotone, ObjectSubtractIconLight as ObjectSubtractIconLightDuotone, ObjectSubtractIconRegular as ObjectSubtractIconRegularDuotone, ObjectSubtractIconThin as ObjectSubtractIconThinDuotone } from "../static/duotone/o.js";
import { ObjectSubtractIconLight as ObjectSubtractIconLightSharp, ObjectSubtractIconRegular as ObjectSubtractIconRegularSharp, ObjectSubtractIconSolid as ObjectSubtractIconSolidSharp, ObjectSubtractIconThin as ObjectSubtractIconThinSharp } from "../static/sharp/o.js";
import { ObjectSubtractIconLight as ObjectSubtractIconLightSharpDuotone, ObjectSubtractIconRegular as ObjectSubtractIconRegularSharpDuotone, ObjectSubtractIconSolid as ObjectSubtractIconSolidSharpDuotone, ObjectSubtractIconThin as ObjectSubtractIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectSubtractIconLightClassic,
    "regular": ObjectSubtractIconRegularClassic,
    "solid": ObjectSubtractIconSolidClassic,
    "thin": ObjectSubtractIconThinClassic,
  },
  "duotone": {
    "default": ObjectSubtractIconDefaultDuotone,
    "light": ObjectSubtractIconLightDuotone,
    "regular": ObjectSubtractIconRegularDuotone,
    "thin": ObjectSubtractIconThinDuotone,
  },
  "sharp": {
    "light": ObjectSubtractIconLightSharp,
    "regular": ObjectSubtractIconRegularSharp,
    "solid": ObjectSubtractIconSolidSharp,
    "thin": ObjectSubtractIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectSubtractIconLightSharpDuotone,
    "regular": ObjectSubtractIconRegularSharpDuotone,
    "solid": ObjectSubtractIconSolidSharpDuotone,
    "thin": ObjectSubtractIconThinSharpDuotone,
  },
};

export const ObjectSubtractIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
