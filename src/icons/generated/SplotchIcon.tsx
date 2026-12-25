import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SplotchIconLight as SplotchIconLightClassic, SplotchIconRegular as SplotchIconRegularClassic, SplotchIconSolid as SplotchIconSolidClassic, SplotchIconThin as SplotchIconThinClassic } from "../static/classic/s.js";
import { SplotchIconLight as SplotchIconLightDuotone, SplotchIconRegular as SplotchIconRegularDuotone, SplotchIconThin as SplotchIconThinDuotone } from "../static/duotone/s.js";
import { SplotchIconLight as SplotchIconLightSharp, SplotchIconRegular as SplotchIconRegularSharp, SplotchIconSolid as SplotchIconSolidSharp, SplotchIconThin as SplotchIconThinSharp } from "../static/sharp/s.js";
import { SplotchIconLight as SplotchIconLightSharpDuotone, SplotchIconRegular as SplotchIconRegularSharpDuotone, SplotchIconThin as SplotchIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SplotchIconLightClassic,
    "regular": SplotchIconRegularClassic,
    "solid": SplotchIconSolidClassic,
    "thin": SplotchIconThinClassic,
  },
  "duotone": {
    "light": SplotchIconLightDuotone,
    "regular": SplotchIconRegularDuotone,
    "thin": SplotchIconThinDuotone,
  },
  "sharp": {
    "light": SplotchIconLightSharp,
    "regular": SplotchIconRegularSharp,
    "solid": SplotchIconSolidSharp,
    "thin": SplotchIconThinSharp,
  },
  "sharp-duotone": {
    "light": SplotchIconLightSharpDuotone,
    "regular": SplotchIconRegularSharpDuotone,
    "thin": SplotchIconThinSharpDuotone,
  },
};

export const SplotchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
