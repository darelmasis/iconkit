import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectsAlignCenterHorizontalIconLight as ObjectsAlignCenterHorizontalIconLightClassic, ObjectsAlignCenterHorizontalIconRegular as ObjectsAlignCenterHorizontalIconRegularClassic, ObjectsAlignCenterHorizontalIconSolid as ObjectsAlignCenterHorizontalIconSolidClassic, ObjectsAlignCenterHorizontalIconThin as ObjectsAlignCenterHorizontalIconThinClassic } from "../static/classic/o.js";
import { ObjectsAlignCenterHorizontalIconDefault as ObjectsAlignCenterHorizontalIconDefaultDuotone, ObjectsAlignCenterHorizontalIconLight as ObjectsAlignCenterHorizontalIconLightDuotone, ObjectsAlignCenterHorizontalIconRegular as ObjectsAlignCenterHorizontalIconRegularDuotone, ObjectsAlignCenterHorizontalIconThin as ObjectsAlignCenterHorizontalIconThinDuotone } from "../static/duotone/o.js";
import { ObjectsAlignCenterHorizontalIconLight as ObjectsAlignCenterHorizontalIconLightSharp, ObjectsAlignCenterHorizontalIconRegular as ObjectsAlignCenterHorizontalIconRegularSharp, ObjectsAlignCenterHorizontalIconSolid as ObjectsAlignCenterHorizontalIconSolidSharp, ObjectsAlignCenterHorizontalIconThin as ObjectsAlignCenterHorizontalIconThinSharp } from "../static/sharp/o.js";
import { ObjectsAlignCenterHorizontalIconLight as ObjectsAlignCenterHorizontalIconLightSharpDuotone, ObjectsAlignCenterHorizontalIconRegular as ObjectsAlignCenterHorizontalIconRegularSharpDuotone, ObjectsAlignCenterHorizontalIconSolid as ObjectsAlignCenterHorizontalIconSolidSharpDuotone, ObjectsAlignCenterHorizontalIconThin as ObjectsAlignCenterHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectsAlignCenterHorizontalIconLightClassic,
    "regular": ObjectsAlignCenterHorizontalIconRegularClassic,
    "solid": ObjectsAlignCenterHorizontalIconSolidClassic,
    "thin": ObjectsAlignCenterHorizontalIconThinClassic,
  },
  "duotone": {
    "default": ObjectsAlignCenterHorizontalIconDefaultDuotone,
    "light": ObjectsAlignCenterHorizontalIconLightDuotone,
    "regular": ObjectsAlignCenterHorizontalIconRegularDuotone,
    "thin": ObjectsAlignCenterHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": ObjectsAlignCenterHorizontalIconLightSharp,
    "regular": ObjectsAlignCenterHorizontalIconRegularSharp,
    "solid": ObjectsAlignCenterHorizontalIconSolidSharp,
    "thin": ObjectsAlignCenterHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectsAlignCenterHorizontalIconLightSharpDuotone,
    "regular": ObjectsAlignCenterHorizontalIconRegularSharpDuotone,
    "solid": ObjectsAlignCenterHorizontalIconSolidSharpDuotone,
    "thin": ObjectsAlignCenterHorizontalIconThinSharpDuotone,
  },
};

export const ObjectsAlignCenterHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
