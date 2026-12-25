import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignatureLockIconLight as SignatureLockIconLightClassic, SignatureLockIconRegular as SignatureLockIconRegularClassic, SignatureLockIconSolid as SignatureLockIconSolidClassic, SignatureLockIconThin as SignatureLockIconThinClassic } from "../static/classic/s.js";
import { SignatureLockIconDefault as SignatureLockIconDefaultDuotone, SignatureLockIconLight as SignatureLockIconLightDuotone, SignatureLockIconRegular as SignatureLockIconRegularDuotone, SignatureLockIconThin as SignatureLockIconThinDuotone } from "../static/duotone/s.js";
import { SignatureLockIconLight as SignatureLockIconLightSharp, SignatureLockIconRegular as SignatureLockIconRegularSharp, SignatureLockIconSolid as SignatureLockIconSolidSharp, SignatureLockIconThin as SignatureLockIconThinSharp } from "../static/sharp/s.js";
import { SignatureLockIconLight as SignatureLockIconLightSharpDuotone, SignatureLockIconRegular as SignatureLockIconRegularSharpDuotone, SignatureLockIconSolid as SignatureLockIconSolidSharpDuotone, SignatureLockIconThin as SignatureLockIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignatureLockIconLightClassic,
    "regular": SignatureLockIconRegularClassic,
    "solid": SignatureLockIconSolidClassic,
    "thin": SignatureLockIconThinClassic,
  },
  "duotone": {
    "default": SignatureLockIconDefaultDuotone,
    "light": SignatureLockIconLightDuotone,
    "regular": SignatureLockIconRegularDuotone,
    "thin": SignatureLockIconThinDuotone,
  },
  "sharp": {
    "light": SignatureLockIconLightSharp,
    "regular": SignatureLockIconRegularSharp,
    "solid": SignatureLockIconSolidSharp,
    "thin": SignatureLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignatureLockIconLightSharpDuotone,
    "regular": SignatureLockIconRegularSharpDuotone,
    "solid": SignatureLockIconSolidSharpDuotone,
    "thin": SignatureLockIconThinSharpDuotone,
  },
};

export const SignatureLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
