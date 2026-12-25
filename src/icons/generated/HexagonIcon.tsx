import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonIconLight as HexagonIconLightClassic, HexagonIconRegular as HexagonIconRegularClassic, HexagonIconSolid as HexagonIconSolidClassic, HexagonIconThin as HexagonIconThinClassic } from "../static/classic/h.js";
import { HexagonIconLight as HexagonIconLightDuotone, HexagonIconRegular as HexagonIconRegularDuotone, HexagonIconThin as HexagonIconThinDuotone } from "../static/duotone/h.js";
import { HexagonIconLight as HexagonIconLightSharp, HexagonIconRegular as HexagonIconRegularSharp, HexagonIconSolid as HexagonIconSolidSharp, HexagonIconThin as HexagonIconThinSharp } from "../static/sharp/h.js";
import { HexagonIconLight as HexagonIconLightSharpDuotone, HexagonIconRegular as HexagonIconRegularSharpDuotone, HexagonIconThin as HexagonIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonIconLightClassic,
    "regular": HexagonIconRegularClassic,
    "solid": HexagonIconSolidClassic,
    "thin": HexagonIconThinClassic,
  },
  "duotone": {
    "light": HexagonIconLightDuotone,
    "regular": HexagonIconRegularDuotone,
    "thin": HexagonIconThinDuotone,
  },
  "sharp": {
    "light": HexagonIconLightSharp,
    "regular": HexagonIconRegularSharp,
    "solid": HexagonIconSolidSharp,
    "thin": HexagonIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonIconLightSharpDuotone,
    "regular": HexagonIconRegularSharpDuotone,
    "thin": HexagonIconThinSharpDuotone,
  },
};

export const HexagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
