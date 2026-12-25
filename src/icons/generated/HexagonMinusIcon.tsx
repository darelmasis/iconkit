import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonMinusIconLight as HexagonMinusIconLightClassic, HexagonMinusIconRegular as HexagonMinusIconRegularClassic, HexagonMinusIconSolid as HexagonMinusIconSolidClassic, HexagonMinusIconThin as HexagonMinusIconThinClassic } from "../static/classic/h.js";
import { HexagonMinusIconDefault as HexagonMinusIconDefaultDuotone, HexagonMinusIconLight as HexagonMinusIconLightDuotone, HexagonMinusIconRegular as HexagonMinusIconRegularDuotone, HexagonMinusIconThin as HexagonMinusIconThinDuotone } from "../static/duotone/h.js";
import { HexagonMinusIconLight as HexagonMinusIconLightSharp, HexagonMinusIconRegular as HexagonMinusIconRegularSharp, HexagonMinusIconSolid as HexagonMinusIconSolidSharp, HexagonMinusIconThin as HexagonMinusIconThinSharp } from "../static/sharp/h.js";
import { HexagonMinusIconLight as HexagonMinusIconLightSharpDuotone, HexagonMinusIconRegular as HexagonMinusIconRegularSharpDuotone, HexagonMinusIconSolid as HexagonMinusIconSolidSharpDuotone, HexagonMinusIconThin as HexagonMinusIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonMinusIconLightClassic,
    "regular": HexagonMinusIconRegularClassic,
    "solid": HexagonMinusIconSolidClassic,
    "thin": HexagonMinusIconThinClassic,
  },
  "duotone": {
    "default": HexagonMinusIconDefaultDuotone,
    "light": HexagonMinusIconLightDuotone,
    "regular": HexagonMinusIconRegularDuotone,
    "thin": HexagonMinusIconThinDuotone,
  },
  "sharp": {
    "light": HexagonMinusIconLightSharp,
    "regular": HexagonMinusIconRegularSharp,
    "solid": HexagonMinusIconSolidSharp,
    "thin": HexagonMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonMinusIconLightSharpDuotone,
    "regular": HexagonMinusIconRegularSharpDuotone,
    "solid": HexagonMinusIconSolidSharpDuotone,
    "thin": HexagonMinusIconThinSharpDuotone,
  },
};

export const HexagonMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
