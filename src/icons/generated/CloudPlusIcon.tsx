import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudPlusIconLight as CloudPlusIconLightClassic, CloudPlusIconRegular as CloudPlusIconRegularClassic, CloudPlusIconSolid as CloudPlusIconSolidClassic, CloudPlusIconThin as CloudPlusIconThinClassic } from "../static/classic/c.js";
import { CloudPlusIconDefault as CloudPlusIconDefaultDuotone, CloudPlusIconLight as CloudPlusIconLightDuotone, CloudPlusIconRegular as CloudPlusIconRegularDuotone, CloudPlusIconThin as CloudPlusIconThinDuotone } from "../static/duotone/c.js";
import { CloudPlusIconLight as CloudPlusIconLightSharp, CloudPlusIconRegular as CloudPlusIconRegularSharp, CloudPlusIconSolid as CloudPlusIconSolidSharp, CloudPlusIconThin as CloudPlusIconThinSharp } from "../static/sharp/c.js";
import { CloudPlusIconLight as CloudPlusIconLightSharpDuotone, CloudPlusIconRegular as CloudPlusIconRegularSharpDuotone, CloudPlusIconSolid as CloudPlusIconSolidSharpDuotone, CloudPlusIconThin as CloudPlusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudPlusIconLightClassic,
    "regular": CloudPlusIconRegularClassic,
    "solid": CloudPlusIconSolidClassic,
    "thin": CloudPlusIconThinClassic,
  },
  "duotone": {
    "default": CloudPlusIconDefaultDuotone,
    "light": CloudPlusIconLightDuotone,
    "regular": CloudPlusIconRegularDuotone,
    "thin": CloudPlusIconThinDuotone,
  },
  "sharp": {
    "light": CloudPlusIconLightSharp,
    "regular": CloudPlusIconRegularSharp,
    "solid": CloudPlusIconSolidSharp,
    "thin": CloudPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudPlusIconLightSharpDuotone,
    "regular": CloudPlusIconRegularSharpDuotone,
    "solid": CloudPlusIconSolidSharpDuotone,
    "thin": CloudPlusIconThinSharpDuotone,
  },
};

export const CloudPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
