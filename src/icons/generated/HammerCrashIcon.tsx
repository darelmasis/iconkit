import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HammerCrashIconLight as HammerCrashIconLightClassic, HammerCrashIconRegular as HammerCrashIconRegularClassic, HammerCrashIconSolid as HammerCrashIconSolidClassic, HammerCrashIconThin as HammerCrashIconThinClassic } from "../static/classic/h.js";
import { HammerCrashIconDefault as HammerCrashIconDefaultDuotone, HammerCrashIconLight as HammerCrashIconLightDuotone, HammerCrashIconRegular as HammerCrashIconRegularDuotone, HammerCrashIconThin as HammerCrashIconThinDuotone } from "../static/duotone/h.js";
import { HammerCrashIconLight as HammerCrashIconLightSharp, HammerCrashIconRegular as HammerCrashIconRegularSharp, HammerCrashIconSolid as HammerCrashIconSolidSharp, HammerCrashIconThin as HammerCrashIconThinSharp } from "../static/sharp/h.js";
import { HammerCrashIconLight as HammerCrashIconLightSharpDuotone, HammerCrashIconRegular as HammerCrashIconRegularSharpDuotone, HammerCrashIconSolid as HammerCrashIconSolidSharpDuotone, HammerCrashIconThin as HammerCrashIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HammerCrashIconLightClassic,
    "regular": HammerCrashIconRegularClassic,
    "solid": HammerCrashIconSolidClassic,
    "thin": HammerCrashIconThinClassic,
  },
  "duotone": {
    "default": HammerCrashIconDefaultDuotone,
    "light": HammerCrashIconLightDuotone,
    "regular": HammerCrashIconRegularDuotone,
    "thin": HammerCrashIconThinDuotone,
  },
  "sharp": {
    "light": HammerCrashIconLightSharp,
    "regular": HammerCrashIconRegularSharp,
    "solid": HammerCrashIconSolidSharp,
    "thin": HammerCrashIconThinSharp,
  },
  "sharp-duotone": {
    "light": HammerCrashIconLightSharpDuotone,
    "regular": HammerCrashIconRegularSharpDuotone,
    "solid": HammerCrashIconSolidSharpDuotone,
    "thin": HammerCrashIconThinSharpDuotone,
  },
};

export const HammerCrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
