import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DistributeSpacingVerticalIconLight as DistributeSpacingVerticalIconLightClassic, DistributeSpacingVerticalIconRegular as DistributeSpacingVerticalIconRegularClassic, DistributeSpacingVerticalIconSolid as DistributeSpacingVerticalIconSolidClassic, DistributeSpacingVerticalIconThin as DistributeSpacingVerticalIconThinClassic } from "../static/classic/d.js";
import { DistributeSpacingVerticalIconDefault as DistributeSpacingVerticalIconDefaultDuotone, DistributeSpacingVerticalIconLight as DistributeSpacingVerticalIconLightDuotone, DistributeSpacingVerticalIconRegular as DistributeSpacingVerticalIconRegularDuotone, DistributeSpacingVerticalIconThin as DistributeSpacingVerticalIconThinDuotone } from "../static/duotone/d.js";
import { DistributeSpacingVerticalIconLight as DistributeSpacingVerticalIconLightSharp, DistributeSpacingVerticalIconRegular as DistributeSpacingVerticalIconRegularSharp, DistributeSpacingVerticalIconSolid as DistributeSpacingVerticalIconSolidSharp, DistributeSpacingVerticalIconThin as DistributeSpacingVerticalIconThinSharp } from "../static/sharp/d.js";
import { DistributeSpacingVerticalIconLight as DistributeSpacingVerticalIconLightSharpDuotone, DistributeSpacingVerticalIconRegular as DistributeSpacingVerticalIconRegularSharpDuotone, DistributeSpacingVerticalIconSolid as DistributeSpacingVerticalIconSolidSharpDuotone, DistributeSpacingVerticalIconThin as DistributeSpacingVerticalIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DistributeSpacingVerticalIconLightClassic,
    "regular": DistributeSpacingVerticalIconRegularClassic,
    "solid": DistributeSpacingVerticalIconSolidClassic,
    "thin": DistributeSpacingVerticalIconThinClassic,
  },
  "duotone": {
    "default": DistributeSpacingVerticalIconDefaultDuotone,
    "light": DistributeSpacingVerticalIconLightDuotone,
    "regular": DistributeSpacingVerticalIconRegularDuotone,
    "thin": DistributeSpacingVerticalIconThinDuotone,
  },
  "sharp": {
    "light": DistributeSpacingVerticalIconLightSharp,
    "regular": DistributeSpacingVerticalIconRegularSharp,
    "solid": DistributeSpacingVerticalIconSolidSharp,
    "thin": DistributeSpacingVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": DistributeSpacingVerticalIconLightSharpDuotone,
    "regular": DistributeSpacingVerticalIconRegularSharpDuotone,
    "solid": DistributeSpacingVerticalIconSolidSharpDuotone,
    "thin": DistributeSpacingVerticalIconThinSharpDuotone,
  },
};

export const DistributeSpacingVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
