import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectsAlignCenterVerticalIconLight as ObjectsAlignCenterVerticalIconLightClassic, ObjectsAlignCenterVerticalIconRegular as ObjectsAlignCenterVerticalIconRegularClassic, ObjectsAlignCenterVerticalIconSolid as ObjectsAlignCenterVerticalIconSolidClassic, ObjectsAlignCenterVerticalIconThin as ObjectsAlignCenterVerticalIconThinClassic } from "../static/classic/o.js";
import { ObjectsAlignCenterVerticalIconDefault as ObjectsAlignCenterVerticalIconDefaultDuotone, ObjectsAlignCenterVerticalIconLight as ObjectsAlignCenterVerticalIconLightDuotone, ObjectsAlignCenterVerticalIconRegular as ObjectsAlignCenterVerticalIconRegularDuotone, ObjectsAlignCenterVerticalIconThin as ObjectsAlignCenterVerticalIconThinDuotone } from "../static/duotone/o.js";
import { ObjectsAlignCenterVerticalIconLight as ObjectsAlignCenterVerticalIconLightSharp, ObjectsAlignCenterVerticalIconRegular as ObjectsAlignCenterVerticalIconRegularSharp, ObjectsAlignCenterVerticalIconSolid as ObjectsAlignCenterVerticalIconSolidSharp, ObjectsAlignCenterVerticalIconThin as ObjectsAlignCenterVerticalIconThinSharp } from "../static/sharp/o.js";
import { ObjectsAlignCenterVerticalIconLight as ObjectsAlignCenterVerticalIconLightSharpDuotone, ObjectsAlignCenterVerticalIconRegular as ObjectsAlignCenterVerticalIconRegularSharpDuotone, ObjectsAlignCenterVerticalIconSolid as ObjectsAlignCenterVerticalIconSolidSharpDuotone, ObjectsAlignCenterVerticalIconThin as ObjectsAlignCenterVerticalIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectsAlignCenterVerticalIconLightClassic,
    "regular": ObjectsAlignCenterVerticalIconRegularClassic,
    "solid": ObjectsAlignCenterVerticalIconSolidClassic,
    "thin": ObjectsAlignCenterVerticalIconThinClassic,
  },
  "duotone": {
    "default": ObjectsAlignCenterVerticalIconDefaultDuotone,
    "light": ObjectsAlignCenterVerticalIconLightDuotone,
    "regular": ObjectsAlignCenterVerticalIconRegularDuotone,
    "thin": ObjectsAlignCenterVerticalIconThinDuotone,
  },
  "sharp": {
    "light": ObjectsAlignCenterVerticalIconLightSharp,
    "regular": ObjectsAlignCenterVerticalIconRegularSharp,
    "solid": ObjectsAlignCenterVerticalIconSolidSharp,
    "thin": ObjectsAlignCenterVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectsAlignCenterVerticalIconLightSharpDuotone,
    "regular": ObjectsAlignCenterVerticalIconRegularSharpDuotone,
    "solid": ObjectsAlignCenterVerticalIconSolidSharpDuotone,
    "thin": ObjectsAlignCenterVerticalIconThinSharpDuotone,
  },
};

export const ObjectsAlignCenterVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
