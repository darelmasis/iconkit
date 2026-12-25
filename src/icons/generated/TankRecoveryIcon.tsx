import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TankRecoveryIconLight as TankRecoveryIconLightClassic, TankRecoveryIconRegular as TankRecoveryIconRegularClassic, TankRecoveryIconSolid as TankRecoveryIconSolidClassic, TankRecoveryIconThin as TankRecoveryIconThinClassic } from "../static/classic/t.js";
import { TankRecoveryIconDefault as TankRecoveryIconDefaultDuotone, TankRecoveryIconLight as TankRecoveryIconLightDuotone, TankRecoveryIconRegular as TankRecoveryIconRegularDuotone, TankRecoveryIconThin as TankRecoveryIconThinDuotone } from "../static/duotone/t.js";
import { TankRecoveryIconLight as TankRecoveryIconLightSharp, TankRecoveryIconRegular as TankRecoveryIconRegularSharp, TankRecoveryIconSolid as TankRecoveryIconSolidSharp, TankRecoveryIconThin as TankRecoveryIconThinSharp } from "../static/sharp/t.js";
import { TankRecoveryIconLight as TankRecoveryIconLightSharpDuotone, TankRecoveryIconRegular as TankRecoveryIconRegularSharpDuotone, TankRecoveryIconSolid as TankRecoveryIconSolidSharpDuotone, TankRecoveryIconThin as TankRecoveryIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TankRecoveryIconLightClassic,
    "regular": TankRecoveryIconRegularClassic,
    "solid": TankRecoveryIconSolidClassic,
    "thin": TankRecoveryIconThinClassic,
  },
  "duotone": {
    "default": TankRecoveryIconDefaultDuotone,
    "light": TankRecoveryIconLightDuotone,
    "regular": TankRecoveryIconRegularDuotone,
    "thin": TankRecoveryIconThinDuotone,
  },
  "sharp": {
    "light": TankRecoveryIconLightSharp,
    "regular": TankRecoveryIconRegularSharp,
    "solid": TankRecoveryIconSolidSharp,
    "thin": TankRecoveryIconThinSharp,
  },
  "sharp-duotone": {
    "light": TankRecoveryIconLightSharpDuotone,
    "regular": TankRecoveryIconRegularSharpDuotone,
    "solid": TankRecoveryIconSolidSharpDuotone,
    "thin": TankRecoveryIconThinSharpDuotone,
  },
};

export const TankRecoveryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
