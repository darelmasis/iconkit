import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignIconLight as SignIconLightClassic, SignIconRegular as SignIconRegularClassic, SignIconSolid as SignIconSolidClassic, SignIconThin as SignIconThinClassic } from "../static/classic/s.js";
import { SignIconDefault as SignIconDefaultDuotone, SignIconLight as SignIconLightDuotone, SignIconRegular as SignIconRegularDuotone, SignIconThin as SignIconThinDuotone } from "../static/duotone/s.js";
import { SignIconLight as SignIconLightSharp, SignIconRegular as SignIconRegularSharp, SignIconSolid as SignIconSolidSharp, SignIconThin as SignIconThinSharp } from "../static/sharp/s.js";
import { SignIconLight as SignIconLightSharpDuotone, SignIconRegular as SignIconRegularSharpDuotone, SignIconSolid as SignIconSolidSharpDuotone, SignIconThin as SignIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignIconLightClassic,
    "regular": SignIconRegularClassic,
    "solid": SignIconSolidClassic,
    "thin": SignIconThinClassic,
  },
  "duotone": {
    "default": SignIconDefaultDuotone,
    "light": SignIconLightDuotone,
    "regular": SignIconRegularDuotone,
    "thin": SignIconThinDuotone,
  },
  "sharp": {
    "light": SignIconLightSharp,
    "regular": SignIconRegularSharp,
    "solid": SignIconSolidSharp,
    "thin": SignIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignIconLightSharpDuotone,
    "regular": SignIconRegularSharpDuotone,
    "solid": SignIconSolidSharpDuotone,
    "thin": SignIconThinSharpDuotone,
  },
};

export const SignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
