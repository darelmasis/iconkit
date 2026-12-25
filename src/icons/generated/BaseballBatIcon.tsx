import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BaseballBatIconLight as BaseballBatIconLightClassic, BaseballBatIconRegular as BaseballBatIconRegularClassic, BaseballBatIconSolid as BaseballBatIconSolidClassic, BaseballBatIconThin as BaseballBatIconThinClassic } from "../static/classic/b.js";
import { BaseballBatIconDefault as BaseballBatIconDefaultDuotone, BaseballBatIconLight as BaseballBatIconLightDuotone, BaseballBatIconRegular as BaseballBatIconRegularDuotone, BaseballBatIconThin as BaseballBatIconThinDuotone } from "../static/duotone/b.js";
import { BaseballBatIconLight as BaseballBatIconLightSharp, BaseballBatIconRegular as BaseballBatIconRegularSharp, BaseballBatIconSolid as BaseballBatIconSolidSharp, BaseballBatIconThin as BaseballBatIconThinSharp } from "../static/sharp/b.js";
import { BaseballBatIconLight as BaseballBatIconLightSharpDuotone, BaseballBatIconRegular as BaseballBatIconRegularSharpDuotone, BaseballBatIconSolid as BaseballBatIconSolidSharpDuotone, BaseballBatIconThin as BaseballBatIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BaseballBatIconLightClassic,
    "regular": BaseballBatIconRegularClassic,
    "solid": BaseballBatIconSolidClassic,
    "thin": BaseballBatIconThinClassic,
  },
  "duotone": {
    "default": BaseballBatIconDefaultDuotone,
    "light": BaseballBatIconLightDuotone,
    "regular": BaseballBatIconRegularDuotone,
    "thin": BaseballBatIconThinDuotone,
  },
  "sharp": {
    "light": BaseballBatIconLightSharp,
    "regular": BaseballBatIconRegularSharp,
    "solid": BaseballBatIconSolidSharp,
    "thin": BaseballBatIconThinSharp,
  },
  "sharp-duotone": {
    "light": BaseballBatIconLightSharpDuotone,
    "regular": BaseballBatIconRegularSharpDuotone,
    "solid": BaseballBatIconSolidSharpDuotone,
    "thin": BaseballBatIconThinSharpDuotone,
  },
};

export const BaseballBatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
