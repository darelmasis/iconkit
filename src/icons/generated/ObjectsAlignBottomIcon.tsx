import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectsAlignBottomIconLight as ObjectsAlignBottomIconLightClassic, ObjectsAlignBottomIconRegular as ObjectsAlignBottomIconRegularClassic, ObjectsAlignBottomIconSolid as ObjectsAlignBottomIconSolidClassic, ObjectsAlignBottomIconThin as ObjectsAlignBottomIconThinClassic } from "../static/classic/o.js";
import { ObjectsAlignBottomIconDefault as ObjectsAlignBottomIconDefaultDuotone, ObjectsAlignBottomIconLight as ObjectsAlignBottomIconLightDuotone, ObjectsAlignBottomIconRegular as ObjectsAlignBottomIconRegularDuotone, ObjectsAlignBottomIconThin as ObjectsAlignBottomIconThinDuotone } from "../static/duotone/o.js";
import { ObjectsAlignBottomIconLight as ObjectsAlignBottomIconLightSharp, ObjectsAlignBottomIconRegular as ObjectsAlignBottomIconRegularSharp, ObjectsAlignBottomIconSolid as ObjectsAlignBottomIconSolidSharp, ObjectsAlignBottomIconThin as ObjectsAlignBottomIconThinSharp } from "../static/sharp/o.js";
import { ObjectsAlignBottomIconLight as ObjectsAlignBottomIconLightSharpDuotone, ObjectsAlignBottomIconRegular as ObjectsAlignBottomIconRegularSharpDuotone, ObjectsAlignBottomIconSolid as ObjectsAlignBottomIconSolidSharpDuotone, ObjectsAlignBottomIconThin as ObjectsAlignBottomIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectsAlignBottomIconLightClassic,
    "regular": ObjectsAlignBottomIconRegularClassic,
    "solid": ObjectsAlignBottomIconSolidClassic,
    "thin": ObjectsAlignBottomIconThinClassic,
  },
  "duotone": {
    "default": ObjectsAlignBottomIconDefaultDuotone,
    "light": ObjectsAlignBottomIconLightDuotone,
    "regular": ObjectsAlignBottomIconRegularDuotone,
    "thin": ObjectsAlignBottomIconThinDuotone,
  },
  "sharp": {
    "light": ObjectsAlignBottomIconLightSharp,
    "regular": ObjectsAlignBottomIconRegularSharp,
    "solid": ObjectsAlignBottomIconSolidSharp,
    "thin": ObjectsAlignBottomIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectsAlignBottomIconLightSharpDuotone,
    "regular": ObjectsAlignBottomIconRegularSharpDuotone,
    "solid": ObjectsAlignBottomIconSolidSharpDuotone,
    "thin": ObjectsAlignBottomIconThinSharpDuotone,
  },
};

export const ObjectsAlignBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
