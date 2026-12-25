import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonDivideIconLight as HexagonDivideIconLightClassic, HexagonDivideIconRegular as HexagonDivideIconRegularClassic, HexagonDivideIconSolid as HexagonDivideIconSolidClassic, HexagonDivideIconThin as HexagonDivideIconThinClassic } from "../static/classic/h.js";
import { HexagonDivideIconDefault as HexagonDivideIconDefaultDuotone, HexagonDivideIconLight as HexagonDivideIconLightDuotone, HexagonDivideIconRegular as HexagonDivideIconRegularDuotone, HexagonDivideIconThin as HexagonDivideIconThinDuotone } from "../static/duotone/h.js";
import { HexagonDivideIconLight as HexagonDivideIconLightSharp, HexagonDivideIconRegular as HexagonDivideIconRegularSharp, HexagonDivideIconSolid as HexagonDivideIconSolidSharp, HexagonDivideIconThin as HexagonDivideIconThinSharp } from "../static/sharp/h.js";
import { HexagonDivideIconLight as HexagonDivideIconLightSharpDuotone, HexagonDivideIconRegular as HexagonDivideIconRegularSharpDuotone, HexagonDivideIconSolid as HexagonDivideIconSolidSharpDuotone, HexagonDivideIconThin as HexagonDivideIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonDivideIconLightClassic,
    "regular": HexagonDivideIconRegularClassic,
    "solid": HexagonDivideIconSolidClassic,
    "thin": HexagonDivideIconThinClassic,
  },
  "duotone": {
    "default": HexagonDivideIconDefaultDuotone,
    "light": HexagonDivideIconLightDuotone,
    "regular": HexagonDivideIconRegularDuotone,
    "thin": HexagonDivideIconThinDuotone,
  },
  "sharp": {
    "light": HexagonDivideIconLightSharp,
    "regular": HexagonDivideIconRegularSharp,
    "solid": HexagonDivideIconSolidSharp,
    "thin": HexagonDivideIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonDivideIconLightSharpDuotone,
    "regular": HexagonDivideIconRegularSharpDuotone,
    "solid": HexagonDivideIconSolidSharpDuotone,
    "thin": HexagonDivideIconThinSharpDuotone,
  },
};

export const HexagonDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
