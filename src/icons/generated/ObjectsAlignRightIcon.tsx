import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectsAlignRightIconLight as ObjectsAlignRightIconLightClassic, ObjectsAlignRightIconRegular as ObjectsAlignRightIconRegularClassic, ObjectsAlignRightIconSolid as ObjectsAlignRightIconSolidClassic, ObjectsAlignRightIconThin as ObjectsAlignRightIconThinClassic } from "../static/classic/o.js";
import { ObjectsAlignRightIconDefault as ObjectsAlignRightIconDefaultDuotone, ObjectsAlignRightIconLight as ObjectsAlignRightIconLightDuotone, ObjectsAlignRightIconRegular as ObjectsAlignRightIconRegularDuotone, ObjectsAlignRightIconThin as ObjectsAlignRightIconThinDuotone } from "../static/duotone/o.js";
import { ObjectsAlignRightIconLight as ObjectsAlignRightIconLightSharp, ObjectsAlignRightIconRegular as ObjectsAlignRightIconRegularSharp, ObjectsAlignRightIconSolid as ObjectsAlignRightIconSolidSharp, ObjectsAlignRightIconThin as ObjectsAlignRightIconThinSharp } from "../static/sharp/o.js";
import { ObjectsAlignRightIconLight as ObjectsAlignRightIconLightSharpDuotone, ObjectsAlignRightIconRegular as ObjectsAlignRightIconRegularSharpDuotone, ObjectsAlignRightIconSolid as ObjectsAlignRightIconSolidSharpDuotone, ObjectsAlignRightIconThin as ObjectsAlignRightIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectsAlignRightIconLightClassic,
    "regular": ObjectsAlignRightIconRegularClassic,
    "solid": ObjectsAlignRightIconSolidClassic,
    "thin": ObjectsAlignRightIconThinClassic,
  },
  "duotone": {
    "default": ObjectsAlignRightIconDefaultDuotone,
    "light": ObjectsAlignRightIconLightDuotone,
    "regular": ObjectsAlignRightIconRegularDuotone,
    "thin": ObjectsAlignRightIconThinDuotone,
  },
  "sharp": {
    "light": ObjectsAlignRightIconLightSharp,
    "regular": ObjectsAlignRightIconRegularSharp,
    "solid": ObjectsAlignRightIconSolidSharp,
    "thin": ObjectsAlignRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectsAlignRightIconLightSharpDuotone,
    "regular": ObjectsAlignRightIconRegularSharpDuotone,
    "solid": ObjectsAlignRightIconSolidSharpDuotone,
    "thin": ObjectsAlignRightIconThinSharpDuotone,
  },
};

export const ObjectsAlignRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
