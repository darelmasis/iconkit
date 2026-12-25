import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonPlusIconLight as HexagonPlusIconLightClassic, HexagonPlusIconRegular as HexagonPlusIconRegularClassic, HexagonPlusIconSolid as HexagonPlusIconSolidClassic, HexagonPlusIconThin as HexagonPlusIconThinClassic } from "../static/classic/h.js";
import { HexagonPlusIconDefault as HexagonPlusIconDefaultDuotone, HexagonPlusIconLight as HexagonPlusIconLightDuotone, HexagonPlusIconRegular as HexagonPlusIconRegularDuotone, HexagonPlusIconThin as HexagonPlusIconThinDuotone } from "../static/duotone/h.js";
import { HexagonPlusIconLight as HexagonPlusIconLightSharp, HexagonPlusIconRegular as HexagonPlusIconRegularSharp, HexagonPlusIconSolid as HexagonPlusIconSolidSharp, HexagonPlusIconThin as HexagonPlusIconThinSharp } from "../static/sharp/h.js";
import { HexagonPlusIconLight as HexagonPlusIconLightSharpDuotone, HexagonPlusIconRegular as HexagonPlusIconRegularSharpDuotone, HexagonPlusIconSolid as HexagonPlusIconSolidSharpDuotone, HexagonPlusIconThin as HexagonPlusIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonPlusIconLightClassic,
    "regular": HexagonPlusIconRegularClassic,
    "solid": HexagonPlusIconSolidClassic,
    "thin": HexagonPlusIconThinClassic,
  },
  "duotone": {
    "default": HexagonPlusIconDefaultDuotone,
    "light": HexagonPlusIconLightDuotone,
    "regular": HexagonPlusIconRegularDuotone,
    "thin": HexagonPlusIconThinDuotone,
  },
  "sharp": {
    "light": HexagonPlusIconLightSharp,
    "regular": HexagonPlusIconRegularSharp,
    "solid": HexagonPlusIconSolidSharp,
    "thin": HexagonPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonPlusIconLightSharpDuotone,
    "regular": HexagonPlusIconRegularSharpDuotone,
    "solid": HexagonPlusIconSolidSharpDuotone,
    "thin": HexagonPlusIconThinSharpDuotone,
  },
};

export const HexagonPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
