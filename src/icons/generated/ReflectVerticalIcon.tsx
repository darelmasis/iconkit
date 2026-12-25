import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ReflectVerticalIconLight as ReflectVerticalIconLightClassic, ReflectVerticalIconRegular as ReflectVerticalIconRegularClassic, ReflectVerticalIconSolid as ReflectVerticalIconSolidClassic, ReflectVerticalIconThin as ReflectVerticalIconThinClassic } from "../static/classic/r.js";
import { ReflectVerticalIconDefault as ReflectVerticalIconDefaultDuotone, ReflectVerticalIconLight as ReflectVerticalIconLightDuotone, ReflectVerticalIconRegular as ReflectVerticalIconRegularDuotone, ReflectVerticalIconThin as ReflectVerticalIconThinDuotone } from "../static/duotone/r.js";
import { ReflectVerticalIconLight as ReflectVerticalIconLightSharp, ReflectVerticalIconRegular as ReflectVerticalIconRegularSharp, ReflectVerticalIconSolid as ReflectVerticalIconSolidSharp, ReflectVerticalIconThin as ReflectVerticalIconThinSharp } from "../static/sharp/r.js";
import { ReflectVerticalIconLight as ReflectVerticalIconLightSharpDuotone, ReflectVerticalIconRegular as ReflectVerticalIconRegularSharpDuotone, ReflectVerticalIconSolid as ReflectVerticalIconSolidSharpDuotone, ReflectVerticalIconThin as ReflectVerticalIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ReflectVerticalIconLightClassic,
    "regular": ReflectVerticalIconRegularClassic,
    "solid": ReflectVerticalIconSolidClassic,
    "thin": ReflectVerticalIconThinClassic,
  },
  "duotone": {
    "default": ReflectVerticalIconDefaultDuotone,
    "light": ReflectVerticalIconLightDuotone,
    "regular": ReflectVerticalIconRegularDuotone,
    "thin": ReflectVerticalIconThinDuotone,
  },
  "sharp": {
    "light": ReflectVerticalIconLightSharp,
    "regular": ReflectVerticalIconRegularSharp,
    "solid": ReflectVerticalIconSolidSharp,
    "thin": ReflectVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ReflectVerticalIconLightSharpDuotone,
    "regular": ReflectVerticalIconRegularSharpDuotone,
    "solid": ReflectVerticalIconSolidSharpDuotone,
    "thin": ReflectVerticalIconThinSharpDuotone,
  },
};

export const ReflectVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
