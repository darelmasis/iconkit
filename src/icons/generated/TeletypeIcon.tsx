import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TeletypeIconLight as TeletypeIconLightClassic, TeletypeIconRegular as TeletypeIconRegularClassic, TeletypeIconSolid as TeletypeIconSolidClassic, TeletypeIconThin as TeletypeIconThinClassic } from "../static/classic/t.js";
import { TeletypeIconDefault as TeletypeIconDefaultDuotone, TeletypeIconLight as TeletypeIconLightDuotone, TeletypeIconRegular as TeletypeIconRegularDuotone, TeletypeIconThin as TeletypeIconThinDuotone } from "../static/duotone/t.js";
import { TeletypeIconLight as TeletypeIconLightSharp, TeletypeIconRegular as TeletypeIconRegularSharp, TeletypeIconSolid as TeletypeIconSolidSharp, TeletypeIconThin as TeletypeIconThinSharp } from "../static/sharp/t.js";
import { TeletypeIconLight as TeletypeIconLightSharpDuotone, TeletypeIconRegular as TeletypeIconRegularSharpDuotone, TeletypeIconSolid as TeletypeIconSolidSharpDuotone, TeletypeIconThin as TeletypeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TeletypeIconLightClassic,
    "regular": TeletypeIconRegularClassic,
    "solid": TeletypeIconSolidClassic,
    "thin": TeletypeIconThinClassic,
  },
  "duotone": {
    "default": TeletypeIconDefaultDuotone,
    "light": TeletypeIconLightDuotone,
    "regular": TeletypeIconRegularDuotone,
    "thin": TeletypeIconThinDuotone,
  },
  "sharp": {
    "light": TeletypeIconLightSharp,
    "regular": TeletypeIconRegularSharp,
    "solid": TeletypeIconSolidSharp,
    "thin": TeletypeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TeletypeIconLightSharpDuotone,
    "regular": TeletypeIconRegularSharpDuotone,
    "solid": TeletypeIconSolidSharpDuotone,
    "thin": TeletypeIconThinSharpDuotone,
  },
};

export const TeletypeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
