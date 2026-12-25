import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TireFlatIconLight as TireFlatIconLightClassic, TireFlatIconRegular as TireFlatIconRegularClassic, TireFlatIconSolid as TireFlatIconSolidClassic, TireFlatIconThin as TireFlatIconThinClassic } from "../static/classic/t.js";
import { TireFlatIconDefault as TireFlatIconDefaultDuotone, TireFlatIconLight as TireFlatIconLightDuotone, TireFlatIconRegular as TireFlatIconRegularDuotone, TireFlatIconThin as TireFlatIconThinDuotone } from "../static/duotone/t.js";
import { TireFlatIconLight as TireFlatIconLightSharp, TireFlatIconRegular as TireFlatIconRegularSharp, TireFlatIconSolid as TireFlatIconSolidSharp, TireFlatIconThin as TireFlatIconThinSharp } from "../static/sharp/t.js";
import { TireFlatIconLight as TireFlatIconLightSharpDuotone, TireFlatIconRegular as TireFlatIconRegularSharpDuotone, TireFlatIconSolid as TireFlatIconSolidSharpDuotone, TireFlatIconThin as TireFlatIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TireFlatIconLightClassic,
    "regular": TireFlatIconRegularClassic,
    "solid": TireFlatIconSolidClassic,
    "thin": TireFlatIconThinClassic,
  },
  "duotone": {
    "default": TireFlatIconDefaultDuotone,
    "light": TireFlatIconLightDuotone,
    "regular": TireFlatIconRegularDuotone,
    "thin": TireFlatIconThinDuotone,
  },
  "sharp": {
    "light": TireFlatIconLightSharp,
    "regular": TireFlatIconRegularSharp,
    "solid": TireFlatIconSolidSharp,
    "thin": TireFlatIconThinSharp,
  },
  "sharp-duotone": {
    "light": TireFlatIconLightSharpDuotone,
    "regular": TireFlatIconRegularSharpDuotone,
    "solid": TireFlatIconSolidSharpDuotone,
    "thin": TireFlatIconThinSharpDuotone,
  },
};

export const TireFlatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
