import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderCenterHIconLight as BorderCenterHIconLightClassic, BorderCenterHIconRegular as BorderCenterHIconRegularClassic, BorderCenterHIconSolid as BorderCenterHIconSolidClassic, BorderCenterHIconThin as BorderCenterHIconThinClassic } from "../static/classic/b.js";
import { BorderCenterHIconDefault as BorderCenterHIconDefaultDuotone, BorderCenterHIconLight as BorderCenterHIconLightDuotone, BorderCenterHIconRegular as BorderCenterHIconRegularDuotone, BorderCenterHIconThin as BorderCenterHIconThinDuotone } from "../static/duotone/b.js";
import { BorderCenterHIconLight as BorderCenterHIconLightSharp, BorderCenterHIconRegular as BorderCenterHIconRegularSharp, BorderCenterHIconSolid as BorderCenterHIconSolidSharp, BorderCenterHIconThin as BorderCenterHIconThinSharp } from "../static/sharp/b.js";
import { BorderCenterHIconLight as BorderCenterHIconLightSharpDuotone, BorderCenterHIconRegular as BorderCenterHIconRegularSharpDuotone, BorderCenterHIconSolid as BorderCenterHIconSolidSharpDuotone, BorderCenterHIconThin as BorderCenterHIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderCenterHIconLightClassic,
    "regular": BorderCenterHIconRegularClassic,
    "solid": BorderCenterHIconSolidClassic,
    "thin": BorderCenterHIconThinClassic,
  },
  "duotone": {
    "default": BorderCenterHIconDefaultDuotone,
    "light": BorderCenterHIconLightDuotone,
    "regular": BorderCenterHIconRegularDuotone,
    "thin": BorderCenterHIconThinDuotone,
  },
  "sharp": {
    "light": BorderCenterHIconLightSharp,
    "regular": BorderCenterHIconRegularSharp,
    "solid": BorderCenterHIconSolidSharp,
    "thin": BorderCenterHIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderCenterHIconLightSharpDuotone,
    "regular": BorderCenterHIconRegularSharpDuotone,
    "solid": BorderCenterHIconSolidSharpDuotone,
    "thin": BorderCenterHIconThinSharpDuotone,
  },
};

export const BorderCenterHIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
