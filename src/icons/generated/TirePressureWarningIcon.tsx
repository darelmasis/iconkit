import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TirePressureWarningIconLight as TirePressureWarningIconLightClassic, TirePressureWarningIconRegular as TirePressureWarningIconRegularClassic, TirePressureWarningIconSolid as TirePressureWarningIconSolidClassic, TirePressureWarningIconThin as TirePressureWarningIconThinClassic } from "../static/classic/t.js";
import { TirePressureWarningIconDefault as TirePressureWarningIconDefaultDuotone, TirePressureWarningIconLight as TirePressureWarningIconLightDuotone, TirePressureWarningIconRegular as TirePressureWarningIconRegularDuotone, TirePressureWarningIconThin as TirePressureWarningIconThinDuotone } from "../static/duotone/t.js";
import { TirePressureWarningIconLight as TirePressureWarningIconLightSharp, TirePressureWarningIconRegular as TirePressureWarningIconRegularSharp, TirePressureWarningIconSolid as TirePressureWarningIconSolidSharp, TirePressureWarningIconThin as TirePressureWarningIconThinSharp } from "../static/sharp/t.js";
import { TirePressureWarningIconLight as TirePressureWarningIconLightSharpDuotone, TirePressureWarningIconRegular as TirePressureWarningIconRegularSharpDuotone, TirePressureWarningIconSolid as TirePressureWarningIconSolidSharpDuotone, TirePressureWarningIconThin as TirePressureWarningIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TirePressureWarningIconLightClassic,
    "regular": TirePressureWarningIconRegularClassic,
    "solid": TirePressureWarningIconSolidClassic,
    "thin": TirePressureWarningIconThinClassic,
  },
  "duotone": {
    "default": TirePressureWarningIconDefaultDuotone,
    "light": TirePressureWarningIconLightDuotone,
    "regular": TirePressureWarningIconRegularDuotone,
    "thin": TirePressureWarningIconThinDuotone,
  },
  "sharp": {
    "light": TirePressureWarningIconLightSharp,
    "regular": TirePressureWarningIconRegularSharp,
    "solid": TirePressureWarningIconSolidSharp,
    "thin": TirePressureWarningIconThinSharp,
  },
  "sharp-duotone": {
    "light": TirePressureWarningIconLightSharpDuotone,
    "regular": TirePressureWarningIconRegularSharpDuotone,
    "solid": TirePressureWarningIconSolidSharpDuotone,
    "thin": TirePressureWarningIconThinSharpDuotone,
  },
};

export const TirePressureWarningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
