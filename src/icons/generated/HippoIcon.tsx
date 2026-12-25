import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HippoIconLight as HippoIconLightClassic, HippoIconRegular as HippoIconRegularClassic, HippoIconSolid as HippoIconSolidClassic, HippoIconThin as HippoIconThinClassic } from "../static/classic/h.js";
import { HippoIconDefault as HippoIconDefaultDuotone, HippoIconLight as HippoIconLightDuotone, HippoIconRegular as HippoIconRegularDuotone, HippoIconThin as HippoIconThinDuotone } from "../static/duotone/h.js";
import { HippoIconLight as HippoIconLightSharp, HippoIconRegular as HippoIconRegularSharp, HippoIconSolid as HippoIconSolidSharp, HippoIconThin as HippoIconThinSharp } from "../static/sharp/h.js";
import { HippoIconLight as HippoIconLightSharpDuotone, HippoIconRegular as HippoIconRegularSharpDuotone, HippoIconSolid as HippoIconSolidSharpDuotone, HippoIconThin as HippoIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HippoIconLightClassic,
    "regular": HippoIconRegularClassic,
    "solid": HippoIconSolidClassic,
    "thin": HippoIconThinClassic,
  },
  "duotone": {
    "default": HippoIconDefaultDuotone,
    "light": HippoIconLightDuotone,
    "regular": HippoIconRegularDuotone,
    "thin": HippoIconThinDuotone,
  },
  "sharp": {
    "light": HippoIconLightSharp,
    "regular": HippoIconRegularSharp,
    "solid": HippoIconSolidSharp,
    "thin": HippoIconThinSharp,
  },
  "sharp-duotone": {
    "light": HippoIconLightSharpDuotone,
    "regular": HippoIconRegularSharpDuotone,
    "solid": HippoIconSolidSharpDuotone,
    "thin": HippoIconThinSharpDuotone,
  },
};

export const HippoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
