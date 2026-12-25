import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BorderCenterVIconLight as BorderCenterVIconLightClassic, BorderCenterVIconRegular as BorderCenterVIconRegularClassic, BorderCenterVIconSolid as BorderCenterVIconSolidClassic, BorderCenterVIconThin as BorderCenterVIconThinClassic } from "../static/classic/b.js";
import { BorderCenterVIconDefault as BorderCenterVIconDefaultDuotone, BorderCenterVIconLight as BorderCenterVIconLightDuotone, BorderCenterVIconRegular as BorderCenterVIconRegularDuotone, BorderCenterVIconThin as BorderCenterVIconThinDuotone } from "../static/duotone/b.js";
import { BorderCenterVIconLight as BorderCenterVIconLightSharp, BorderCenterVIconRegular as BorderCenterVIconRegularSharp, BorderCenterVIconSolid as BorderCenterVIconSolidSharp, BorderCenterVIconThin as BorderCenterVIconThinSharp } from "../static/sharp/b.js";
import { BorderCenterVIconLight as BorderCenterVIconLightSharpDuotone, BorderCenterVIconRegular as BorderCenterVIconRegularSharpDuotone, BorderCenterVIconSolid as BorderCenterVIconSolidSharpDuotone, BorderCenterVIconThin as BorderCenterVIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BorderCenterVIconLightClassic,
    "regular": BorderCenterVIconRegularClassic,
    "solid": BorderCenterVIconSolidClassic,
    "thin": BorderCenterVIconThinClassic,
  },
  "duotone": {
    "default": BorderCenterVIconDefaultDuotone,
    "light": BorderCenterVIconLightDuotone,
    "regular": BorderCenterVIconRegularDuotone,
    "thin": BorderCenterVIconThinDuotone,
  },
  "sharp": {
    "light": BorderCenterVIconLightSharp,
    "regular": BorderCenterVIconRegularSharp,
    "solid": BorderCenterVIconSolidSharp,
    "thin": BorderCenterVIconThinSharp,
  },
  "sharp-duotone": {
    "light": BorderCenterVIconLightSharpDuotone,
    "regular": BorderCenterVIconRegularSharpDuotone,
    "solid": BorderCenterVIconSolidSharpDuotone,
    "thin": BorderCenterVIconThinSharpDuotone,
  },
};

export const BorderCenterVIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
