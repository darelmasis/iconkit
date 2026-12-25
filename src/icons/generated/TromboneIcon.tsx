import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TromboneIconLight as TromboneIconLightClassic, TromboneIconRegular as TromboneIconRegularClassic, TromboneIconSolid as TromboneIconSolidClassic, TromboneIconThin as TromboneIconThinClassic } from "../static/classic/t.js";
import { TromboneIconDefault as TromboneIconDefaultDuotone, TromboneIconLight as TromboneIconLightDuotone, TromboneIconRegular as TromboneIconRegularDuotone, TromboneIconThin as TromboneIconThinDuotone } from "../static/duotone/t.js";
import { TromboneIconLight as TromboneIconLightSharp, TromboneIconRegular as TromboneIconRegularSharp, TromboneIconSolid as TromboneIconSolidSharp, TromboneIconThin as TromboneIconThinSharp } from "../static/sharp/t.js";
import { TromboneIconLight as TromboneIconLightSharpDuotone, TromboneIconRegular as TromboneIconRegularSharpDuotone, TromboneIconSolid as TromboneIconSolidSharpDuotone, TromboneIconThin as TromboneIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TromboneIconLightClassic,
    "regular": TromboneIconRegularClassic,
    "solid": TromboneIconSolidClassic,
    "thin": TromboneIconThinClassic,
  },
  "duotone": {
    "default": TromboneIconDefaultDuotone,
    "light": TromboneIconLightDuotone,
    "regular": TromboneIconRegularDuotone,
    "thin": TromboneIconThinDuotone,
  },
  "sharp": {
    "light": TromboneIconLightSharp,
    "regular": TromboneIconRegularSharp,
    "solid": TromboneIconSolidSharp,
    "thin": TromboneIconThinSharp,
  },
  "sharp-duotone": {
    "light": TromboneIconLightSharpDuotone,
    "regular": TromboneIconRegularSharpDuotone,
    "solid": TromboneIconSolidSharpDuotone,
    "thin": TromboneIconThinSharpDuotone,
  },
};

export const TromboneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
