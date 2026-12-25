import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnchorCircleCheckIconLight as AnchorCircleCheckIconLightClassic, AnchorCircleCheckIconRegular as AnchorCircleCheckIconRegularClassic, AnchorCircleCheckIconSolid as AnchorCircleCheckIconSolidClassic, AnchorCircleCheckIconThin as AnchorCircleCheckIconThinClassic } from "../static/classic/a.js";
import { AnchorCircleCheckIconDefault as AnchorCircleCheckIconDefaultDuotone, AnchorCircleCheckIconLight as AnchorCircleCheckIconLightDuotone, AnchorCircleCheckIconRegular as AnchorCircleCheckIconRegularDuotone, AnchorCircleCheckIconThin as AnchorCircleCheckIconThinDuotone } from "../static/duotone/a.js";
import { AnchorCircleCheckIconLight as AnchorCircleCheckIconLightSharp, AnchorCircleCheckIconRegular as AnchorCircleCheckIconRegularSharp, AnchorCircleCheckIconSolid as AnchorCircleCheckIconSolidSharp, AnchorCircleCheckIconThin as AnchorCircleCheckIconThinSharp } from "../static/sharp/a.js";
import { AnchorCircleCheckIconLight as AnchorCircleCheckIconLightSharpDuotone, AnchorCircleCheckIconRegular as AnchorCircleCheckIconRegularSharpDuotone, AnchorCircleCheckIconSolid as AnchorCircleCheckIconSolidSharpDuotone, AnchorCircleCheckIconThin as AnchorCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AnchorCircleCheckIconLightClassic,
    "regular": AnchorCircleCheckIconRegularClassic,
    "solid": AnchorCircleCheckIconSolidClassic,
    "thin": AnchorCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": AnchorCircleCheckIconDefaultDuotone,
    "light": AnchorCircleCheckIconLightDuotone,
    "regular": AnchorCircleCheckIconRegularDuotone,
    "thin": AnchorCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": AnchorCircleCheckIconLightSharp,
    "regular": AnchorCircleCheckIconRegularSharp,
    "solid": AnchorCircleCheckIconSolidSharp,
    "thin": AnchorCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnchorCircleCheckIconLightSharpDuotone,
    "regular": AnchorCircleCheckIconRegularSharpDuotone,
    "solid": AnchorCircleCheckIconSolidSharpDuotone,
    "thin": AnchorCircleCheckIconThinSharpDuotone,
  },
};

export const AnchorCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
