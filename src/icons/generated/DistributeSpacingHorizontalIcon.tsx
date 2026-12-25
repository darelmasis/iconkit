import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DistributeSpacingHorizontalIconLight as DistributeSpacingHorizontalIconLightClassic, DistributeSpacingHorizontalIconRegular as DistributeSpacingHorizontalIconRegularClassic, DistributeSpacingHorizontalIconSolid as DistributeSpacingHorizontalIconSolidClassic, DistributeSpacingHorizontalIconThin as DistributeSpacingHorizontalIconThinClassic } from "../static/classic/d.js";
import { DistributeSpacingHorizontalIconDefault as DistributeSpacingHorizontalIconDefaultDuotone, DistributeSpacingHorizontalIconLight as DistributeSpacingHorizontalIconLightDuotone, DistributeSpacingHorizontalIconRegular as DistributeSpacingHorizontalIconRegularDuotone, DistributeSpacingHorizontalIconThin as DistributeSpacingHorizontalIconThinDuotone } from "../static/duotone/d.js";
import { DistributeSpacingHorizontalIconLight as DistributeSpacingHorizontalIconLightSharp, DistributeSpacingHorizontalIconRegular as DistributeSpacingHorizontalIconRegularSharp, DistributeSpacingHorizontalIconSolid as DistributeSpacingHorizontalIconSolidSharp, DistributeSpacingHorizontalIconThin as DistributeSpacingHorizontalIconThinSharp } from "../static/sharp/d.js";
import { DistributeSpacingHorizontalIconLight as DistributeSpacingHorizontalIconLightSharpDuotone, DistributeSpacingHorizontalIconRegular as DistributeSpacingHorizontalIconRegularSharpDuotone, DistributeSpacingHorizontalIconSolid as DistributeSpacingHorizontalIconSolidSharpDuotone, DistributeSpacingHorizontalIconThin as DistributeSpacingHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DistributeSpacingHorizontalIconLightClassic,
    "regular": DistributeSpacingHorizontalIconRegularClassic,
    "solid": DistributeSpacingHorizontalIconSolidClassic,
    "thin": DistributeSpacingHorizontalIconThinClassic,
  },
  "duotone": {
    "default": DistributeSpacingHorizontalIconDefaultDuotone,
    "light": DistributeSpacingHorizontalIconLightDuotone,
    "regular": DistributeSpacingHorizontalIconRegularDuotone,
    "thin": DistributeSpacingHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": DistributeSpacingHorizontalIconLightSharp,
    "regular": DistributeSpacingHorizontalIconRegularSharp,
    "solid": DistributeSpacingHorizontalIconSolidSharp,
    "thin": DistributeSpacingHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": DistributeSpacingHorizontalIconLightSharpDuotone,
    "regular": DistributeSpacingHorizontalIconRegularSharpDuotone,
    "solid": DistributeSpacingHorizontalIconSolidSharpDuotone,
    "thin": DistributeSpacingHorizontalIconThinSharpDuotone,
  },
};

export const DistributeSpacingHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
