import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BalanceScaleIconLight as BalanceScaleIconLightClassic, BalanceScaleIconRegular as BalanceScaleIconRegularClassic, BalanceScaleIconSolid as BalanceScaleIconSolidClassic, BalanceScaleIconThin as BalanceScaleIconThinClassic } from "../static/classic/b.js";
import { BalanceScaleIconDefault as BalanceScaleIconDefaultDuotone, BalanceScaleIconLight as BalanceScaleIconLightDuotone, BalanceScaleIconRegular as BalanceScaleIconRegularDuotone, BalanceScaleIconThin as BalanceScaleIconThinDuotone } from "../static/duotone/b.js";
import { BalanceScaleIconLight as BalanceScaleIconLightSharp, BalanceScaleIconRegular as BalanceScaleIconRegularSharp, BalanceScaleIconSolid as BalanceScaleIconSolidSharp, BalanceScaleIconThin as BalanceScaleIconThinSharp } from "../static/sharp/b.js";
import { BalanceScaleIconLight as BalanceScaleIconLightSharpDuotone, BalanceScaleIconRegular as BalanceScaleIconRegularSharpDuotone, BalanceScaleIconSolid as BalanceScaleIconSolidSharpDuotone, BalanceScaleIconThin as BalanceScaleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BalanceScaleIconLightClassic,
    "regular": BalanceScaleIconRegularClassic,
    "solid": BalanceScaleIconSolidClassic,
    "thin": BalanceScaleIconThinClassic,
  },
  "duotone": {
    "default": BalanceScaleIconDefaultDuotone,
    "light": BalanceScaleIconLightDuotone,
    "regular": BalanceScaleIconRegularDuotone,
    "thin": BalanceScaleIconThinDuotone,
  },
  "sharp": {
    "light": BalanceScaleIconLightSharp,
    "regular": BalanceScaleIconRegularSharp,
    "solid": BalanceScaleIconSolidSharp,
    "thin": BalanceScaleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BalanceScaleIconLightSharpDuotone,
    "regular": BalanceScaleIconRegularSharpDuotone,
    "solid": BalanceScaleIconSolidSharpDuotone,
    "thin": BalanceScaleIconThinSharpDuotone,
  },
};

export const BalanceScaleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
