import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudMeatballIconLight as CloudMeatballIconLightClassic, CloudMeatballIconRegular as CloudMeatballIconRegularClassic, CloudMeatballIconSolid as CloudMeatballIconSolidClassic, CloudMeatballIconThin as CloudMeatballIconThinClassic } from "../static/classic/c.js";
import { CloudMeatballIconDefault as CloudMeatballIconDefaultDuotone, CloudMeatballIconLight as CloudMeatballIconLightDuotone, CloudMeatballIconRegular as CloudMeatballIconRegularDuotone, CloudMeatballIconThin as CloudMeatballIconThinDuotone } from "../static/duotone/c.js";
import { CloudMeatballIconLight as CloudMeatballIconLightSharp, CloudMeatballIconRegular as CloudMeatballIconRegularSharp, CloudMeatballIconSolid as CloudMeatballIconSolidSharp, CloudMeatballIconThin as CloudMeatballIconThinSharp } from "../static/sharp/c.js";
import { CloudMeatballIconLight as CloudMeatballIconLightSharpDuotone, CloudMeatballIconRegular as CloudMeatballIconRegularSharpDuotone, CloudMeatballIconSolid as CloudMeatballIconSolidSharpDuotone, CloudMeatballIconThin as CloudMeatballIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudMeatballIconLightClassic,
    "regular": CloudMeatballIconRegularClassic,
    "solid": CloudMeatballIconSolidClassic,
    "thin": CloudMeatballIconThinClassic,
  },
  "duotone": {
    "default": CloudMeatballIconDefaultDuotone,
    "light": CloudMeatballIconLightDuotone,
    "regular": CloudMeatballIconRegularDuotone,
    "thin": CloudMeatballIconThinDuotone,
  },
  "sharp": {
    "light": CloudMeatballIconLightSharp,
    "regular": CloudMeatballIconRegularSharp,
    "solid": CloudMeatballIconSolidSharp,
    "thin": CloudMeatballIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudMeatballIconLightSharpDuotone,
    "regular": CloudMeatballIconRegularSharpDuotone,
    "solid": CloudMeatballIconSolidSharpDuotone,
    "thin": CloudMeatballIconThinSharpDuotone,
  },
};

export const CloudMeatballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
