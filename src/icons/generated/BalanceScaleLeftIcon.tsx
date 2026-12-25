import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BalanceScaleLeftIconLight as BalanceScaleLeftIconLightClassic, BalanceScaleLeftIconRegular as BalanceScaleLeftIconRegularClassic, BalanceScaleLeftIconSolid as BalanceScaleLeftIconSolidClassic, BalanceScaleLeftIconThin as BalanceScaleLeftIconThinClassic } from "../static/classic/b.js";
import { BalanceScaleLeftIconDefault as BalanceScaleLeftIconDefaultDuotone, BalanceScaleLeftIconLight as BalanceScaleLeftIconLightDuotone, BalanceScaleLeftIconRegular as BalanceScaleLeftIconRegularDuotone, BalanceScaleLeftIconThin as BalanceScaleLeftIconThinDuotone } from "../static/duotone/b.js";
import { BalanceScaleLeftIconLight as BalanceScaleLeftIconLightSharp, BalanceScaleLeftIconRegular as BalanceScaleLeftIconRegularSharp, BalanceScaleLeftIconSolid as BalanceScaleLeftIconSolidSharp, BalanceScaleLeftIconThin as BalanceScaleLeftIconThinSharp } from "../static/sharp/b.js";
import { BalanceScaleLeftIconLight as BalanceScaleLeftIconLightSharpDuotone, BalanceScaleLeftIconRegular as BalanceScaleLeftIconRegularSharpDuotone, BalanceScaleLeftIconSolid as BalanceScaleLeftIconSolidSharpDuotone, BalanceScaleLeftIconThin as BalanceScaleLeftIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BalanceScaleLeftIconLightClassic,
    "regular": BalanceScaleLeftIconRegularClassic,
    "solid": BalanceScaleLeftIconSolidClassic,
    "thin": BalanceScaleLeftIconThinClassic,
  },
  "duotone": {
    "default": BalanceScaleLeftIconDefaultDuotone,
    "light": BalanceScaleLeftIconLightDuotone,
    "regular": BalanceScaleLeftIconRegularDuotone,
    "thin": BalanceScaleLeftIconThinDuotone,
  },
  "sharp": {
    "light": BalanceScaleLeftIconLightSharp,
    "regular": BalanceScaleLeftIconRegularSharp,
    "solid": BalanceScaleLeftIconSolidSharp,
    "thin": BalanceScaleLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": BalanceScaleLeftIconLightSharpDuotone,
    "regular": BalanceScaleLeftIconRegularSharpDuotone,
    "solid": BalanceScaleLeftIconSolidSharpDuotone,
    "thin": BalanceScaleLeftIconThinSharpDuotone,
  },
};

export const BalanceScaleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
