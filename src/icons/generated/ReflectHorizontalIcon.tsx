import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ReflectHorizontalIconLight as ReflectHorizontalIconLightClassic, ReflectHorizontalIconRegular as ReflectHorizontalIconRegularClassic, ReflectHorizontalIconSolid as ReflectHorizontalIconSolidClassic, ReflectHorizontalIconThin as ReflectHorizontalIconThinClassic } from "../static/classic/r.js";
import { ReflectHorizontalIconDefault as ReflectHorizontalIconDefaultDuotone, ReflectHorizontalIconLight as ReflectHorizontalIconLightDuotone, ReflectHorizontalIconRegular as ReflectHorizontalIconRegularDuotone, ReflectHorizontalIconThin as ReflectHorizontalIconThinDuotone } from "../static/duotone/r.js";
import { ReflectHorizontalIconLight as ReflectHorizontalIconLightSharp, ReflectHorizontalIconRegular as ReflectHorizontalIconRegularSharp, ReflectHorizontalIconSolid as ReflectHorizontalIconSolidSharp, ReflectHorizontalIconThin as ReflectHorizontalIconThinSharp } from "../static/sharp/r.js";
import { ReflectHorizontalIconLight as ReflectHorizontalIconLightSharpDuotone, ReflectHorizontalIconRegular as ReflectHorizontalIconRegularSharpDuotone, ReflectHorizontalIconSolid as ReflectHorizontalIconSolidSharpDuotone, ReflectHorizontalIconThin as ReflectHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ReflectHorizontalIconLightClassic,
    "regular": ReflectHorizontalIconRegularClassic,
    "solid": ReflectHorizontalIconSolidClassic,
    "thin": ReflectHorizontalIconThinClassic,
  },
  "duotone": {
    "default": ReflectHorizontalIconDefaultDuotone,
    "light": ReflectHorizontalIconLightDuotone,
    "regular": ReflectHorizontalIconRegularDuotone,
    "thin": ReflectHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": ReflectHorizontalIconLightSharp,
    "regular": ReflectHorizontalIconRegularSharp,
    "solid": ReflectHorizontalIconSolidSharp,
    "thin": ReflectHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ReflectHorizontalIconLightSharpDuotone,
    "regular": ReflectHorizontalIconRegularSharpDuotone,
    "solid": ReflectHorizontalIconSolidSharpDuotone,
    "thin": ReflectHorizontalIconThinSharpDuotone,
  },
};

export const ReflectHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
