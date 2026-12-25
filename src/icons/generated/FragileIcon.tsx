import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FragileIconLight as FragileIconLightClassic, FragileIconRegular as FragileIconRegularClassic, FragileIconSolid as FragileIconSolidClassic, FragileIconThin as FragileIconThinClassic } from "../static/classic/f.js";
import { FragileIconDefault as FragileIconDefaultDuotone, FragileIconLight as FragileIconLightDuotone, FragileIconRegular as FragileIconRegularDuotone, FragileIconThin as FragileIconThinDuotone } from "../static/duotone/f.js";
import { FragileIconLight as FragileIconLightSharp, FragileIconRegular as FragileIconRegularSharp, FragileIconSolid as FragileIconSolidSharp, FragileIconThin as FragileIconThinSharp } from "../static/sharp/f.js";
import { FragileIconLight as FragileIconLightSharpDuotone, FragileIconRegular as FragileIconRegularSharpDuotone, FragileIconSolid as FragileIconSolidSharpDuotone, FragileIconThin as FragileIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FragileIconLightClassic,
    "regular": FragileIconRegularClassic,
    "solid": FragileIconSolidClassic,
    "thin": FragileIconThinClassic,
  },
  "duotone": {
    "default": FragileIconDefaultDuotone,
    "light": FragileIconLightDuotone,
    "regular": FragileIconRegularDuotone,
    "thin": FragileIconThinDuotone,
  },
  "sharp": {
    "light": FragileIconLightSharp,
    "regular": FragileIconRegularSharp,
    "solid": FragileIconSolidSharp,
    "thin": FragileIconThinSharp,
  },
  "sharp-duotone": {
    "light": FragileIconLightSharpDuotone,
    "regular": FragileIconRegularSharpDuotone,
    "solid": FragileIconSolidSharpDuotone,
    "thin": FragileIconThinSharpDuotone,
  },
};

export const FragileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
