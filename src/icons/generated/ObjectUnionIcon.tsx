import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectUnionIconLight as ObjectUnionIconLightClassic, ObjectUnionIconRegular as ObjectUnionIconRegularClassic, ObjectUnionIconSolid as ObjectUnionIconSolidClassic, ObjectUnionIconThin as ObjectUnionIconThinClassic } from "../static/classic/o.js";
import { ObjectUnionIconDefault as ObjectUnionIconDefaultDuotone, ObjectUnionIconLight as ObjectUnionIconLightDuotone, ObjectUnionIconRegular as ObjectUnionIconRegularDuotone, ObjectUnionIconThin as ObjectUnionIconThinDuotone } from "../static/duotone/o.js";
import { ObjectUnionIconLight as ObjectUnionIconLightSharp, ObjectUnionIconRegular as ObjectUnionIconRegularSharp, ObjectUnionIconSolid as ObjectUnionIconSolidSharp, ObjectUnionIconThin as ObjectUnionIconThinSharp } from "../static/sharp/o.js";
import { ObjectUnionIconLight as ObjectUnionIconLightSharpDuotone, ObjectUnionIconRegular as ObjectUnionIconRegularSharpDuotone, ObjectUnionIconSolid as ObjectUnionIconSolidSharpDuotone, ObjectUnionIconThin as ObjectUnionIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectUnionIconLightClassic,
    "regular": ObjectUnionIconRegularClassic,
    "solid": ObjectUnionIconSolidClassic,
    "thin": ObjectUnionIconThinClassic,
  },
  "duotone": {
    "default": ObjectUnionIconDefaultDuotone,
    "light": ObjectUnionIconLightDuotone,
    "regular": ObjectUnionIconRegularDuotone,
    "thin": ObjectUnionIconThinDuotone,
  },
  "sharp": {
    "light": ObjectUnionIconLightSharp,
    "regular": ObjectUnionIconRegularSharp,
    "solid": ObjectUnionIconSolidSharp,
    "thin": ObjectUnionIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectUnionIconLightSharpDuotone,
    "regular": ObjectUnionIconRegularSharpDuotone,
    "solid": ObjectUnionIconSolidSharpDuotone,
    "thin": ObjectUnionIconThinSharpDuotone,
  },
};

export const ObjectUnionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
