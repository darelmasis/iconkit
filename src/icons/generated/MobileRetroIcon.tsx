import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MobileRetroIconLight as MobileRetroIconLightClassic, MobileRetroIconRegular as MobileRetroIconRegularClassic, MobileRetroIconSolid as MobileRetroIconSolidClassic, MobileRetroIconThin as MobileRetroIconThinClassic } from "../static/classic/m.js";
import { MobileRetroIconDefault as MobileRetroIconDefaultDuotone, MobileRetroIconLight as MobileRetroIconLightDuotone, MobileRetroIconRegular as MobileRetroIconRegularDuotone, MobileRetroIconThin as MobileRetroIconThinDuotone } from "../static/duotone/m.js";
import { MobileRetroIconLight as MobileRetroIconLightSharp, MobileRetroIconRegular as MobileRetroIconRegularSharp, MobileRetroIconSolid as MobileRetroIconSolidSharp, MobileRetroIconThin as MobileRetroIconThinSharp } from "../static/sharp/m.js";
import { MobileRetroIconLight as MobileRetroIconLightSharpDuotone, MobileRetroIconRegular as MobileRetroIconRegularSharpDuotone, MobileRetroIconSolid as MobileRetroIconSolidSharpDuotone, MobileRetroIconThin as MobileRetroIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MobileRetroIconLightClassic,
    "regular": MobileRetroIconRegularClassic,
    "solid": MobileRetroIconSolidClassic,
    "thin": MobileRetroIconThinClassic,
  },
  "duotone": {
    "default": MobileRetroIconDefaultDuotone,
    "light": MobileRetroIconLightDuotone,
    "regular": MobileRetroIconRegularDuotone,
    "thin": MobileRetroIconThinDuotone,
  },
  "sharp": {
    "light": MobileRetroIconLightSharp,
    "regular": MobileRetroIconRegularSharp,
    "solid": MobileRetroIconSolidSharp,
    "thin": MobileRetroIconThinSharp,
  },
  "sharp-duotone": {
    "light": MobileRetroIconLightSharpDuotone,
    "regular": MobileRetroIconRegularSharpDuotone,
    "solid": MobileRetroIconSolidSharpDuotone,
    "thin": MobileRetroIconThinSharpDuotone,
  },
};

export const MobileRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
