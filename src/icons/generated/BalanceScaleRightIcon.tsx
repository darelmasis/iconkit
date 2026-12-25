import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BalanceScaleRightIconLight as BalanceScaleRightIconLightClassic, BalanceScaleRightIconRegular as BalanceScaleRightIconRegularClassic, BalanceScaleRightIconSolid as BalanceScaleRightIconSolidClassic, BalanceScaleRightIconThin as BalanceScaleRightIconThinClassic } from "../static/classic/b.js";
import { BalanceScaleRightIconDefault as BalanceScaleRightIconDefaultDuotone, BalanceScaleRightIconLight as BalanceScaleRightIconLightDuotone, BalanceScaleRightIconRegular as BalanceScaleRightIconRegularDuotone, BalanceScaleRightIconThin as BalanceScaleRightIconThinDuotone } from "../static/duotone/b.js";
import { BalanceScaleRightIconLight as BalanceScaleRightIconLightSharp, BalanceScaleRightIconRegular as BalanceScaleRightIconRegularSharp, BalanceScaleRightIconSolid as BalanceScaleRightIconSolidSharp, BalanceScaleRightIconThin as BalanceScaleRightIconThinSharp } from "../static/sharp/b.js";
import { BalanceScaleRightIconLight as BalanceScaleRightIconLightSharpDuotone, BalanceScaleRightIconRegular as BalanceScaleRightIconRegularSharpDuotone, BalanceScaleRightIconSolid as BalanceScaleRightIconSolidSharpDuotone, BalanceScaleRightIconThin as BalanceScaleRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BalanceScaleRightIconLightClassic,
    "regular": BalanceScaleRightIconRegularClassic,
    "solid": BalanceScaleRightIconSolidClassic,
    "thin": BalanceScaleRightIconThinClassic,
  },
  "duotone": {
    "default": BalanceScaleRightIconDefaultDuotone,
    "light": BalanceScaleRightIconLightDuotone,
    "regular": BalanceScaleRightIconRegularDuotone,
    "thin": BalanceScaleRightIconThinDuotone,
  },
  "sharp": {
    "light": BalanceScaleRightIconLightSharp,
    "regular": BalanceScaleRightIconRegularSharp,
    "solid": BalanceScaleRightIconSolidSharp,
    "thin": BalanceScaleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BalanceScaleRightIconLightSharpDuotone,
    "regular": BalanceScaleRightIconRegularSharpDuotone,
    "solid": BalanceScaleRightIconSolidSharpDuotone,
    "thin": BalanceScaleRightIconThinSharpDuotone,
  },
};

export const BalanceScaleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
