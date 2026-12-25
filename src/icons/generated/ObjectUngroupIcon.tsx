import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectUngroupIconLight as ObjectUngroupIconLightClassic, ObjectUngroupIconRegular as ObjectUngroupIconRegularClassic, ObjectUngroupIconSolid as ObjectUngroupIconSolidClassic, ObjectUngroupIconThin as ObjectUngroupIconThinClassic } from "../static/classic/o.js";
import { ObjectUngroupIconDefault as ObjectUngroupIconDefaultDuotone, ObjectUngroupIconLight as ObjectUngroupIconLightDuotone, ObjectUngroupIconRegular as ObjectUngroupIconRegularDuotone, ObjectUngroupIconThin as ObjectUngroupIconThinDuotone } from "../static/duotone/o.js";
import { ObjectUngroupIconLight as ObjectUngroupIconLightSharp, ObjectUngroupIconRegular as ObjectUngroupIconRegularSharp, ObjectUngroupIconSolid as ObjectUngroupIconSolidSharp, ObjectUngroupIconThin as ObjectUngroupIconThinSharp } from "../static/sharp/o.js";
import { ObjectUngroupIconLight as ObjectUngroupIconLightSharpDuotone, ObjectUngroupIconRegular as ObjectUngroupIconRegularSharpDuotone, ObjectUngroupIconSolid as ObjectUngroupIconSolidSharpDuotone, ObjectUngroupIconThin as ObjectUngroupIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectUngroupIconLightClassic,
    "regular": ObjectUngroupIconRegularClassic,
    "solid": ObjectUngroupIconSolidClassic,
    "thin": ObjectUngroupIconThinClassic,
  },
  "duotone": {
    "default": ObjectUngroupIconDefaultDuotone,
    "light": ObjectUngroupIconLightDuotone,
    "regular": ObjectUngroupIconRegularDuotone,
    "thin": ObjectUngroupIconThinDuotone,
  },
  "sharp": {
    "light": ObjectUngroupIconLightSharp,
    "regular": ObjectUngroupIconRegularSharp,
    "solid": ObjectUngroupIconSolidSharp,
    "thin": ObjectUngroupIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectUngroupIconLightSharpDuotone,
    "regular": ObjectUngroupIconRegularSharpDuotone,
    "solid": ObjectUngroupIconSolidSharpDuotone,
    "thin": ObjectUngroupIconThinSharpDuotone,
  },
};

export const ObjectUngroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
