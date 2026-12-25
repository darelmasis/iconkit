import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudHailMixedIconLight as CloudHailMixedIconLightClassic, CloudHailMixedIconRegular as CloudHailMixedIconRegularClassic, CloudHailMixedIconSolid as CloudHailMixedIconSolidClassic, CloudHailMixedIconThin as CloudHailMixedIconThinClassic } from "../static/classic/c.js";
import { CloudHailMixedIconDefault as CloudHailMixedIconDefaultDuotone, CloudHailMixedIconLight as CloudHailMixedIconLightDuotone, CloudHailMixedIconRegular as CloudHailMixedIconRegularDuotone, CloudHailMixedIconThin as CloudHailMixedIconThinDuotone } from "../static/duotone/c.js";
import { CloudHailMixedIconLight as CloudHailMixedIconLightSharp, CloudHailMixedIconRegular as CloudHailMixedIconRegularSharp, CloudHailMixedIconSolid as CloudHailMixedIconSolidSharp, CloudHailMixedIconThin as CloudHailMixedIconThinSharp } from "../static/sharp/c.js";
import { CloudHailMixedIconLight as CloudHailMixedIconLightSharpDuotone, CloudHailMixedIconRegular as CloudHailMixedIconRegularSharpDuotone, CloudHailMixedIconSolid as CloudHailMixedIconSolidSharpDuotone, CloudHailMixedIconThin as CloudHailMixedIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudHailMixedIconLightClassic,
    "regular": CloudHailMixedIconRegularClassic,
    "solid": CloudHailMixedIconSolidClassic,
    "thin": CloudHailMixedIconThinClassic,
  },
  "duotone": {
    "default": CloudHailMixedIconDefaultDuotone,
    "light": CloudHailMixedIconLightDuotone,
    "regular": CloudHailMixedIconRegularDuotone,
    "thin": CloudHailMixedIconThinDuotone,
  },
  "sharp": {
    "light": CloudHailMixedIconLightSharp,
    "regular": CloudHailMixedIconRegularSharp,
    "solid": CloudHailMixedIconSolidSharp,
    "thin": CloudHailMixedIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudHailMixedIconLightSharpDuotone,
    "regular": CloudHailMixedIconRegularSharpDuotone,
    "solid": CloudHailMixedIconSolidSharpDuotone,
    "thin": CloudHailMixedIconThinSharpDuotone,
  },
};

export const CloudHailMixedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
