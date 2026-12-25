import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnchorCircleXmarkIconLight as AnchorCircleXmarkIconLightClassic, AnchorCircleXmarkIconRegular as AnchorCircleXmarkIconRegularClassic, AnchorCircleXmarkIconSolid as AnchorCircleXmarkIconSolidClassic, AnchorCircleXmarkIconThin as AnchorCircleXmarkIconThinClassic } from "../static/classic/a.js";
import { AnchorCircleXmarkIconDefault as AnchorCircleXmarkIconDefaultDuotone, AnchorCircleXmarkIconLight as AnchorCircleXmarkIconLightDuotone, AnchorCircleXmarkIconRegular as AnchorCircleXmarkIconRegularDuotone, AnchorCircleXmarkIconThin as AnchorCircleXmarkIconThinDuotone } from "../static/duotone/a.js";
import { AnchorCircleXmarkIconLight as AnchorCircleXmarkIconLightSharp, AnchorCircleXmarkIconRegular as AnchorCircleXmarkIconRegularSharp, AnchorCircleXmarkIconSolid as AnchorCircleXmarkIconSolidSharp, AnchorCircleXmarkIconThin as AnchorCircleXmarkIconThinSharp } from "../static/sharp/a.js";
import { AnchorCircleXmarkIconLight as AnchorCircleXmarkIconLightSharpDuotone, AnchorCircleXmarkIconRegular as AnchorCircleXmarkIconRegularSharpDuotone, AnchorCircleXmarkIconSolid as AnchorCircleXmarkIconSolidSharpDuotone, AnchorCircleXmarkIconThin as AnchorCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AnchorCircleXmarkIconLightClassic,
    "regular": AnchorCircleXmarkIconRegularClassic,
    "solid": AnchorCircleXmarkIconSolidClassic,
    "thin": AnchorCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": AnchorCircleXmarkIconDefaultDuotone,
    "light": AnchorCircleXmarkIconLightDuotone,
    "regular": AnchorCircleXmarkIconRegularDuotone,
    "thin": AnchorCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": AnchorCircleXmarkIconLightSharp,
    "regular": AnchorCircleXmarkIconRegularSharp,
    "solid": AnchorCircleXmarkIconSolidSharp,
    "thin": AnchorCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnchorCircleXmarkIconLightSharpDuotone,
    "regular": AnchorCircleXmarkIconRegularSharpDuotone,
    "solid": AnchorCircleXmarkIconSolidSharpDuotone,
    "thin": AnchorCircleXmarkIconThinSharpDuotone,
  },
};

export const AnchorCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
