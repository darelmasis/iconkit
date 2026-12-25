import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleTugrikIconLight as CircleTugrikIconLightClassic, CircleTugrikIconRegular as CircleTugrikIconRegularClassic, CircleTugrikIconSolid as CircleTugrikIconSolidClassic, CircleTugrikIconThin as CircleTugrikIconThinClassic } from "../static/classic/c.js";
import { CircleTugrikIconDefault as CircleTugrikIconDefaultDuotone, CircleTugrikIconLight as CircleTugrikIconLightDuotone, CircleTugrikIconRegular as CircleTugrikIconRegularDuotone, CircleTugrikIconThin as CircleTugrikIconThinDuotone } from "../static/duotone/c.js";
import { CircleTugrikIconLight as CircleTugrikIconLightSharp, CircleTugrikIconRegular as CircleTugrikIconRegularSharp, CircleTugrikIconSolid as CircleTugrikIconSolidSharp, CircleTugrikIconThin as CircleTugrikIconThinSharp } from "../static/sharp/c.js";
import { CircleTugrikIconLight as CircleTugrikIconLightSharpDuotone, CircleTugrikIconRegular as CircleTugrikIconRegularSharpDuotone, CircleTugrikIconSolid as CircleTugrikIconSolidSharpDuotone, CircleTugrikIconThin as CircleTugrikIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleTugrikIconLightClassic,
    "regular": CircleTugrikIconRegularClassic,
    "solid": CircleTugrikIconSolidClassic,
    "thin": CircleTugrikIconThinClassic,
  },
  "duotone": {
    "default": CircleTugrikIconDefaultDuotone,
    "light": CircleTugrikIconLightDuotone,
    "regular": CircleTugrikIconRegularDuotone,
    "thin": CircleTugrikIconThinDuotone,
  },
  "sharp": {
    "light": CircleTugrikIconLightSharp,
    "regular": CircleTugrikIconRegularSharp,
    "solid": CircleTugrikIconSolidSharp,
    "thin": CircleTugrikIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleTugrikIconLightSharpDuotone,
    "regular": CircleTugrikIconRegularSharpDuotone,
    "solid": CircleTugrikIconSolidSharpDuotone,
    "thin": CircleTugrikIconThinSharpDuotone,
  },
};

export const CircleTugrikIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
