import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EscalatorIconLight as EscalatorIconLightClassic, EscalatorIconRegular as EscalatorIconRegularClassic, EscalatorIconSolid as EscalatorIconSolidClassic, EscalatorIconThin as EscalatorIconThinClassic } from "../static/classic/e.js";
import { EscalatorIconDefault as EscalatorIconDefaultDuotone, EscalatorIconLight as EscalatorIconLightDuotone, EscalatorIconRegular as EscalatorIconRegularDuotone, EscalatorIconThin as EscalatorIconThinDuotone } from "../static/duotone/e.js";
import { EscalatorIconLight as EscalatorIconLightSharp, EscalatorIconRegular as EscalatorIconRegularSharp, EscalatorIconSolid as EscalatorIconSolidSharp, EscalatorIconThin as EscalatorIconThinSharp } from "../static/sharp/e.js";
import { EscalatorIconLight as EscalatorIconLightSharpDuotone, EscalatorIconRegular as EscalatorIconRegularSharpDuotone, EscalatorIconSolid as EscalatorIconSolidSharpDuotone, EscalatorIconThin as EscalatorIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EscalatorIconLightClassic,
    "regular": EscalatorIconRegularClassic,
    "solid": EscalatorIconSolidClassic,
    "thin": EscalatorIconThinClassic,
  },
  "duotone": {
    "default": EscalatorIconDefaultDuotone,
    "light": EscalatorIconLightDuotone,
    "regular": EscalatorIconRegularDuotone,
    "thin": EscalatorIconThinDuotone,
  },
  "sharp": {
    "light": EscalatorIconLightSharp,
    "regular": EscalatorIconRegularSharp,
    "solid": EscalatorIconSolidSharp,
    "thin": EscalatorIconThinSharp,
  },
  "sharp-duotone": {
    "light": EscalatorIconLightSharpDuotone,
    "regular": EscalatorIconRegularSharpDuotone,
    "solid": EscalatorIconSolidSharpDuotone,
    "thin": EscalatorIconThinSharpDuotone,
  },
};

export const EscalatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
