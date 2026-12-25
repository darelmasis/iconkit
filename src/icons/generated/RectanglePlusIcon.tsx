import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectanglePlusIconLight as RectanglePlusIconLightClassic, RectanglePlusIconRegular as RectanglePlusIconRegularClassic, RectanglePlusIconSolid as RectanglePlusIconSolidClassic, RectanglePlusIconThin as RectanglePlusIconThinClassic } from "../static/classic/r.js";
import { RectanglePlusIconDefault as RectanglePlusIconDefaultDuotone, RectanglePlusIconLight as RectanglePlusIconLightDuotone, RectanglePlusIconRegular as RectanglePlusIconRegularDuotone, RectanglePlusIconThin as RectanglePlusIconThinDuotone } from "../static/duotone/r.js";
import { RectanglePlusIconLight as RectanglePlusIconLightSharp, RectanglePlusIconRegular as RectanglePlusIconRegularSharp, RectanglePlusIconSolid as RectanglePlusIconSolidSharp, RectanglePlusIconThin as RectanglePlusIconThinSharp } from "../static/sharp/r.js";
import { RectanglePlusIconLight as RectanglePlusIconLightSharpDuotone, RectanglePlusIconRegular as RectanglePlusIconRegularSharpDuotone, RectanglePlusIconSolid as RectanglePlusIconSolidSharpDuotone, RectanglePlusIconThin as RectanglePlusIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectanglePlusIconLightClassic,
    "regular": RectanglePlusIconRegularClassic,
    "solid": RectanglePlusIconSolidClassic,
    "thin": RectanglePlusIconThinClassic,
  },
  "duotone": {
    "default": RectanglePlusIconDefaultDuotone,
    "light": RectanglePlusIconLightDuotone,
    "regular": RectanglePlusIconRegularDuotone,
    "thin": RectanglePlusIconThinDuotone,
  },
  "sharp": {
    "light": RectanglePlusIconLightSharp,
    "regular": RectanglePlusIconRegularSharp,
    "solid": RectanglePlusIconSolidSharp,
    "thin": RectanglePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectanglePlusIconLightSharpDuotone,
    "regular": RectanglePlusIconRegularSharpDuotone,
    "solid": RectanglePlusIconSolidSharpDuotone,
    "thin": RectanglePlusIconThinSharpDuotone,
  },
};

export const RectanglePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
