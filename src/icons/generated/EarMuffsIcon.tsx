import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarMuffsIconLight as EarMuffsIconLightClassic, EarMuffsIconRegular as EarMuffsIconRegularClassic, EarMuffsIconSolid as EarMuffsIconSolidClassic, EarMuffsIconThin as EarMuffsIconThinClassic } from "../static/classic/e.js";
import { EarMuffsIconDefault as EarMuffsIconDefaultDuotone, EarMuffsIconLight as EarMuffsIconLightDuotone, EarMuffsIconRegular as EarMuffsIconRegularDuotone, EarMuffsIconThin as EarMuffsIconThinDuotone } from "../static/duotone/e.js";
import { EarMuffsIconLight as EarMuffsIconLightSharp, EarMuffsIconRegular as EarMuffsIconRegularSharp, EarMuffsIconSolid as EarMuffsIconSolidSharp, EarMuffsIconThin as EarMuffsIconThinSharp } from "../static/sharp/e.js";
import { EarMuffsIconLight as EarMuffsIconLightSharpDuotone, EarMuffsIconRegular as EarMuffsIconRegularSharpDuotone, EarMuffsIconSolid as EarMuffsIconSolidSharpDuotone, EarMuffsIconThin as EarMuffsIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarMuffsIconLightClassic,
    "regular": EarMuffsIconRegularClassic,
    "solid": EarMuffsIconSolidClassic,
    "thin": EarMuffsIconThinClassic,
  },
  "duotone": {
    "default": EarMuffsIconDefaultDuotone,
    "light": EarMuffsIconLightDuotone,
    "regular": EarMuffsIconRegularDuotone,
    "thin": EarMuffsIconThinDuotone,
  },
  "sharp": {
    "light": EarMuffsIconLightSharp,
    "regular": EarMuffsIconRegularSharp,
    "solid": EarMuffsIconSolidSharp,
    "thin": EarMuffsIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarMuffsIconLightSharpDuotone,
    "regular": EarMuffsIconRegularSharpDuotone,
    "solid": EarMuffsIconSolidSharpDuotone,
    "thin": EarMuffsIconThinSharpDuotone,
  },
};

export const EarMuffsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
