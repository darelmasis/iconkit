import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ObjectsAlignTopIconLight as ObjectsAlignTopIconLightClassic, ObjectsAlignTopIconRegular as ObjectsAlignTopIconRegularClassic, ObjectsAlignTopIconSolid as ObjectsAlignTopIconSolidClassic, ObjectsAlignTopIconThin as ObjectsAlignTopIconThinClassic } from "../static/classic/o.js";
import { ObjectsAlignTopIconDefault as ObjectsAlignTopIconDefaultDuotone, ObjectsAlignTopIconLight as ObjectsAlignTopIconLightDuotone, ObjectsAlignTopIconRegular as ObjectsAlignTopIconRegularDuotone, ObjectsAlignTopIconThin as ObjectsAlignTopIconThinDuotone } from "../static/duotone/o.js";
import { ObjectsAlignTopIconLight as ObjectsAlignTopIconLightSharp, ObjectsAlignTopIconRegular as ObjectsAlignTopIconRegularSharp, ObjectsAlignTopIconSolid as ObjectsAlignTopIconSolidSharp, ObjectsAlignTopIconThin as ObjectsAlignTopIconThinSharp } from "../static/sharp/o.js";
import { ObjectsAlignTopIconLight as ObjectsAlignTopIconLightSharpDuotone, ObjectsAlignTopIconRegular as ObjectsAlignTopIconRegularSharpDuotone, ObjectsAlignTopIconSolid as ObjectsAlignTopIconSolidSharpDuotone, ObjectsAlignTopIconThin as ObjectsAlignTopIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ObjectsAlignTopIconLightClassic,
    "regular": ObjectsAlignTopIconRegularClassic,
    "solid": ObjectsAlignTopIconSolidClassic,
    "thin": ObjectsAlignTopIconThinClassic,
  },
  "duotone": {
    "default": ObjectsAlignTopIconDefaultDuotone,
    "light": ObjectsAlignTopIconLightDuotone,
    "regular": ObjectsAlignTopIconRegularDuotone,
    "thin": ObjectsAlignTopIconThinDuotone,
  },
  "sharp": {
    "light": ObjectsAlignTopIconLightSharp,
    "regular": ObjectsAlignTopIconRegularSharp,
    "solid": ObjectsAlignTopIconSolidSharp,
    "thin": ObjectsAlignTopIconThinSharp,
  },
  "sharp-duotone": {
    "light": ObjectsAlignTopIconLightSharpDuotone,
    "regular": ObjectsAlignTopIconRegularSharpDuotone,
    "solid": ObjectsAlignTopIconSolidSharpDuotone,
    "thin": ObjectsAlignTopIconThinSharpDuotone,
  },
};

export const ObjectsAlignTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
