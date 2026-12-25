import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarIconLight as EarIconLightClassic, EarIconRegular as EarIconRegularClassic, EarIconSolid as EarIconSolidClassic, EarIconThin as EarIconThinClassic } from "../static/classic/e.js";
import { EarIconDefault as EarIconDefaultDuotone, EarIconLight as EarIconLightDuotone, EarIconRegular as EarIconRegularDuotone, EarIconThin as EarIconThinDuotone } from "../static/duotone/e.js";
import { EarIconLight as EarIconLightSharp, EarIconRegular as EarIconRegularSharp, EarIconSolid as EarIconSolidSharp, EarIconThin as EarIconThinSharp } from "../static/sharp/e.js";
import { EarIconLight as EarIconLightSharpDuotone, EarIconRegular as EarIconRegularSharpDuotone, EarIconSolid as EarIconSolidSharpDuotone, EarIconThin as EarIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarIconLightClassic,
    "regular": EarIconRegularClassic,
    "solid": EarIconSolidClassic,
    "thin": EarIconThinClassic,
  },
  "duotone": {
    "default": EarIconDefaultDuotone,
    "light": EarIconLightDuotone,
    "regular": EarIconRegularDuotone,
    "thin": EarIconThinDuotone,
  },
  "sharp": {
    "light": EarIconLightSharp,
    "regular": EarIconRegularSharp,
    "solid": EarIconSolidSharp,
    "thin": EarIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarIconLightSharpDuotone,
    "regular": EarIconRegularSharpDuotone,
    "solid": EarIconSolidSharpDuotone,
    "thin": EarIconThinSharpDuotone,
  },
};

export const EarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
