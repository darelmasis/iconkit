import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectsAlignLeftIconLight as ObjectsAlignLeftIconLightClassic, ObjectsAlignLeftIconRegular as ObjectsAlignLeftIconRegularClassic, ObjectsAlignLeftIconSolid as ObjectsAlignLeftIconSolidClassic, ObjectsAlignLeftIconThin as ObjectsAlignLeftIconThinClassic } from "../static/classic/o.js";
import { ObjectsAlignLeftIconDefault as ObjectsAlignLeftIconDefaultDuotone, ObjectsAlignLeftIconLight as ObjectsAlignLeftIconLightDuotone, ObjectsAlignLeftIconRegular as ObjectsAlignLeftIconRegularDuotone, ObjectsAlignLeftIconThin as ObjectsAlignLeftIconThinDuotone } from "../static/duotone/o.js";
import { ObjectsAlignLeftIconLight as ObjectsAlignLeftIconLightSharp, ObjectsAlignLeftIconRegular as ObjectsAlignLeftIconRegularSharp, ObjectsAlignLeftIconSolid as ObjectsAlignLeftIconSolidSharp, ObjectsAlignLeftIconThin as ObjectsAlignLeftIconThinSharp } from "../static/sharp/o.js";
import { ObjectsAlignLeftIconLight as ObjectsAlignLeftIconLightSharpDuotone, ObjectsAlignLeftIconRegular as ObjectsAlignLeftIconRegularSharpDuotone, ObjectsAlignLeftIconSolid as ObjectsAlignLeftIconSolidSharpDuotone, ObjectsAlignLeftIconThin as ObjectsAlignLeftIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectsAlignLeftIconLightClassic,
    "regular": ObjectsAlignLeftIconRegularClassic,
    "solid": ObjectsAlignLeftIconSolidClassic,
    "thin": ObjectsAlignLeftIconThinClassic,
  },
  "duotone": {
    "default": ObjectsAlignLeftIconDefaultDuotone,
    "light": ObjectsAlignLeftIconLightDuotone,
    "regular": ObjectsAlignLeftIconRegularDuotone,
    "thin": ObjectsAlignLeftIconThinDuotone,
  },
  "sharp": {
    "light": ObjectsAlignLeftIconLightSharp,
    "regular": ObjectsAlignLeftIconRegularSharp,
    "solid": ObjectsAlignLeftIconSolidSharp,
    "thin": ObjectsAlignLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectsAlignLeftIconLightSharpDuotone,
    "regular": ObjectsAlignLeftIconRegularSharpDuotone,
    "solid": ObjectsAlignLeftIconSolidSharpDuotone,
    "thin": ObjectsAlignLeftIconThinSharpDuotone,
  },
};

export const ObjectsAlignLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
