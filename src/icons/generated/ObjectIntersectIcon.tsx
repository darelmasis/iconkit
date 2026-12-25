import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectIntersectIconLight as ObjectIntersectIconLightClassic, ObjectIntersectIconRegular as ObjectIntersectIconRegularClassic, ObjectIntersectIconSolid as ObjectIntersectIconSolidClassic, ObjectIntersectIconThin as ObjectIntersectIconThinClassic } from "../static/classic/o.js";
import { ObjectIntersectIconDefault as ObjectIntersectIconDefaultDuotone, ObjectIntersectIconLight as ObjectIntersectIconLightDuotone, ObjectIntersectIconRegular as ObjectIntersectIconRegularDuotone, ObjectIntersectIconThin as ObjectIntersectIconThinDuotone } from "../static/duotone/o.js";
import { ObjectIntersectIconLight as ObjectIntersectIconLightSharp, ObjectIntersectIconRegular as ObjectIntersectIconRegularSharp, ObjectIntersectIconSolid as ObjectIntersectIconSolidSharp, ObjectIntersectIconThin as ObjectIntersectIconThinSharp } from "../static/sharp/o.js";
import { ObjectIntersectIconLight as ObjectIntersectIconLightSharpDuotone, ObjectIntersectIconRegular as ObjectIntersectIconRegularSharpDuotone, ObjectIntersectIconSolid as ObjectIntersectIconSolidSharpDuotone, ObjectIntersectIconThin as ObjectIntersectIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectIntersectIconLightClassic,
    "regular": ObjectIntersectIconRegularClassic,
    "solid": ObjectIntersectIconSolidClassic,
    "thin": ObjectIntersectIconThinClassic,
  },
  "duotone": {
    "default": ObjectIntersectIconDefaultDuotone,
    "light": ObjectIntersectIconLightDuotone,
    "regular": ObjectIntersectIconRegularDuotone,
    "thin": ObjectIntersectIconThinDuotone,
  },
  "sharp": {
    "light": ObjectIntersectIconLightSharp,
    "regular": ObjectIntersectIconRegularSharp,
    "solid": ObjectIntersectIconSolidSharp,
    "thin": ObjectIntersectIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectIntersectIconLightSharpDuotone,
    "regular": ObjectIntersectIconRegularSharpDuotone,
    "solid": ObjectIntersectIconSolidSharpDuotone,
    "thin": ObjectIntersectIconThinSharpDuotone,
  },
};

export const ObjectIntersectIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
