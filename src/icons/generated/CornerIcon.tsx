import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CornerIconLight as CornerIconLightClassic, CornerIconRegular as CornerIconRegularClassic, CornerIconSolid as CornerIconSolidClassic, CornerIconThin as CornerIconThinClassic } from "../static/classic/c.js";
import { CornerIconLight as CornerIconLightDuotone, CornerIconRegular as CornerIconRegularDuotone, CornerIconThin as CornerIconThinDuotone } from "../static/duotone/c.js";
import { CornerIconLight as CornerIconLightSharp, CornerIconRegular as CornerIconRegularSharp, CornerIconSolid as CornerIconSolidSharp, CornerIconThin as CornerIconThinSharp } from "../static/sharp/c.js";
import { CornerIconLight as CornerIconLightSharpDuotone, CornerIconRegular as CornerIconRegularSharpDuotone, CornerIconThin as CornerIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CornerIconLightClassic,
    "regular": CornerIconRegularClassic,
    "solid": CornerIconSolidClassic,
    "thin": CornerIconThinClassic,
  },
  "duotone": {
    "light": CornerIconLightDuotone,
    "regular": CornerIconRegularDuotone,
    "thin": CornerIconThinDuotone,
  },
  "sharp": {
    "light": CornerIconLightSharp,
    "regular": CornerIconRegularSharp,
    "solid": CornerIconSolidSharp,
    "thin": CornerIconThinSharp,
  },
  "sharp-duotone": {
    "light": CornerIconLightSharpDuotone,
    "regular": CornerIconRegularSharpDuotone,
    "thin": CornerIconThinSharpDuotone,
  },
};

export const CornerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
