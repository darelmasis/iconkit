import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudHailIconLight as CloudHailIconLightClassic, CloudHailIconRegular as CloudHailIconRegularClassic, CloudHailIconSolid as CloudHailIconSolidClassic, CloudHailIconThin as CloudHailIconThinClassic } from "../static/classic/c.js";
import { CloudHailIconDefault as CloudHailIconDefaultDuotone, CloudHailIconLight as CloudHailIconLightDuotone, CloudHailIconRegular as CloudHailIconRegularDuotone, CloudHailIconThin as CloudHailIconThinDuotone } from "../static/duotone/c.js";
import { CloudHailIconLight as CloudHailIconLightSharp, CloudHailIconRegular as CloudHailIconRegularSharp, CloudHailIconSolid as CloudHailIconSolidSharp, CloudHailIconThin as CloudHailIconThinSharp } from "../static/sharp/c.js";
import { CloudHailIconLight as CloudHailIconLightSharpDuotone, CloudHailIconRegular as CloudHailIconRegularSharpDuotone, CloudHailIconSolid as CloudHailIconSolidSharpDuotone, CloudHailIconThin as CloudHailIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudHailIconLightClassic,
    "regular": CloudHailIconRegularClassic,
    "solid": CloudHailIconSolidClassic,
    "thin": CloudHailIconThinClassic,
  },
  "duotone": {
    "default": CloudHailIconDefaultDuotone,
    "light": CloudHailIconLightDuotone,
    "regular": CloudHailIconRegularDuotone,
    "thin": CloudHailIconThinDuotone,
  },
  "sharp": {
    "light": CloudHailIconLightSharp,
    "regular": CloudHailIconRegularSharp,
    "solid": CloudHailIconSolidSharp,
    "thin": CloudHailIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudHailIconLightSharpDuotone,
    "regular": CloudHailIconRegularSharpDuotone,
    "solid": CloudHailIconSolidSharpDuotone,
    "thin": CloudHailIconThinSharpDuotone,
  },
};

export const CloudHailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
