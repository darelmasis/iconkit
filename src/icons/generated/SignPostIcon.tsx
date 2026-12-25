import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignPostIconLight as SignPostIconLightClassic, SignPostIconRegular as SignPostIconRegularClassic, SignPostIconSolid as SignPostIconSolidClassic, SignPostIconThin as SignPostIconThinClassic } from "../static/classic/s.js";
import { SignPostIconDefault as SignPostIconDefaultDuotone, SignPostIconLight as SignPostIconLightDuotone, SignPostIconRegular as SignPostIconRegularDuotone, SignPostIconThin as SignPostIconThinDuotone } from "../static/duotone/s.js";
import { SignPostIconLight as SignPostIconLightSharp, SignPostIconRegular as SignPostIconRegularSharp, SignPostIconSolid as SignPostIconSolidSharp, SignPostIconThin as SignPostIconThinSharp } from "../static/sharp/s.js";
import { SignPostIconLight as SignPostIconLightSharpDuotone, SignPostIconRegular as SignPostIconRegularSharpDuotone, SignPostIconSolid as SignPostIconSolidSharpDuotone, SignPostIconThin as SignPostIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignPostIconLightClassic,
    "regular": SignPostIconRegularClassic,
    "solid": SignPostIconSolidClassic,
    "thin": SignPostIconThinClassic,
  },
  "duotone": {
    "default": SignPostIconDefaultDuotone,
    "light": SignPostIconLightDuotone,
    "regular": SignPostIconRegularDuotone,
    "thin": SignPostIconThinDuotone,
  },
  "sharp": {
    "light": SignPostIconLightSharp,
    "regular": SignPostIconRegularSharp,
    "solid": SignPostIconSolidSharp,
    "thin": SignPostIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignPostIconLightSharpDuotone,
    "regular": SignPostIconRegularSharpDuotone,
    "solid": SignPostIconSolidSharpDuotone,
    "thin": SignPostIconThinSharpDuotone,
  },
};

export const SignPostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
