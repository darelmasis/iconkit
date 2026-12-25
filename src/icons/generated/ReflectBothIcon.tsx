import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ReflectBothIconLight as ReflectBothIconLightClassic, ReflectBothIconRegular as ReflectBothIconRegularClassic, ReflectBothIconSolid as ReflectBothIconSolidClassic, ReflectBothIconThin as ReflectBothIconThinClassic } from "../static/classic/r.js";
import { ReflectBothIconDefault as ReflectBothIconDefaultDuotone, ReflectBothIconLight as ReflectBothIconLightDuotone, ReflectBothIconRegular as ReflectBothIconRegularDuotone, ReflectBothIconThin as ReflectBothIconThinDuotone } from "../static/duotone/r.js";
import { ReflectBothIconLight as ReflectBothIconLightSharp, ReflectBothIconRegular as ReflectBothIconRegularSharp, ReflectBothIconSolid as ReflectBothIconSolidSharp, ReflectBothIconThin as ReflectBothIconThinSharp } from "../static/sharp/r.js";
import { ReflectBothIconLight as ReflectBothIconLightSharpDuotone, ReflectBothIconRegular as ReflectBothIconRegularSharpDuotone, ReflectBothIconSolid as ReflectBothIconSolidSharpDuotone, ReflectBothIconThin as ReflectBothIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ReflectBothIconLightClassic,
    "regular": ReflectBothIconRegularClassic,
    "solid": ReflectBothIconSolidClassic,
    "thin": ReflectBothIconThinClassic,
  },
  "duotone": {
    "default": ReflectBothIconDefaultDuotone,
    "light": ReflectBothIconLightDuotone,
    "regular": ReflectBothIconRegularDuotone,
    "thin": ReflectBothIconThinDuotone,
  },
  "sharp": {
    "light": ReflectBothIconLightSharp,
    "regular": ReflectBothIconRegularSharp,
    "solid": ReflectBothIconSolidSharp,
    "thin": ReflectBothIconThinSharp,
  },
  "sharp-duotone": {
    "light": ReflectBothIconLightSharpDuotone,
    "regular": ReflectBothIconRegularSharpDuotone,
    "solid": ReflectBothIconSolidSharpDuotone,
    "thin": ReflectBothIconThinSharpDuotone,
  },
};

export const ReflectBothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
