import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectsColumnIconLight as ObjectsColumnIconLightClassic, ObjectsColumnIconRegular as ObjectsColumnIconRegularClassic, ObjectsColumnIconSolid as ObjectsColumnIconSolidClassic, ObjectsColumnIconThin as ObjectsColumnIconThinClassic } from "../static/classic/o.js";
import { ObjectsColumnIconDefault as ObjectsColumnIconDefaultDuotone, ObjectsColumnIconLight as ObjectsColumnIconLightDuotone, ObjectsColumnIconRegular as ObjectsColumnIconRegularDuotone, ObjectsColumnIconThin as ObjectsColumnIconThinDuotone } from "../static/duotone/o.js";
import { ObjectsColumnIconLight as ObjectsColumnIconLightSharp, ObjectsColumnIconRegular as ObjectsColumnIconRegularSharp, ObjectsColumnIconSolid as ObjectsColumnIconSolidSharp, ObjectsColumnIconThin as ObjectsColumnIconThinSharp } from "../static/sharp/o.js";
import { ObjectsColumnIconLight as ObjectsColumnIconLightSharpDuotone, ObjectsColumnIconRegular as ObjectsColumnIconRegularSharpDuotone, ObjectsColumnIconSolid as ObjectsColumnIconSolidSharpDuotone, ObjectsColumnIconThin as ObjectsColumnIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectsColumnIconLightClassic,
    "regular": ObjectsColumnIconRegularClassic,
    "solid": ObjectsColumnIconSolidClassic,
    "thin": ObjectsColumnIconThinClassic,
  },
  "duotone": {
    "default": ObjectsColumnIconDefaultDuotone,
    "light": ObjectsColumnIconLightDuotone,
    "regular": ObjectsColumnIconRegularDuotone,
    "thin": ObjectsColumnIconThinDuotone,
  },
  "sharp": {
    "light": ObjectsColumnIconLightSharp,
    "regular": ObjectsColumnIconRegularSharp,
    "solid": ObjectsColumnIconSolidSharp,
    "thin": ObjectsColumnIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectsColumnIconLightSharpDuotone,
    "regular": ObjectsColumnIconRegularSharpDuotone,
    "solid": ObjectsColumnIconSolidSharpDuotone,
    "thin": ObjectsColumnIconThinSharpDuotone,
  },
};

export const ObjectsColumnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
